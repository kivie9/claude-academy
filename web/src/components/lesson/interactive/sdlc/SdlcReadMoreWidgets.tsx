import React, { useState } from 'react';
import { Check, ChevronDown, ChevronRight, Copy, FileCode2 } from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { EditorialCodeBlock } from '../../../MarkdownView';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

interface SdlcReadMoreCardProps {
  widgetId: string;
  readingMode: ReadingMode;
  filePath: string;
  language: string;
  code: string;
}

const SdlcReadMoreCard: React.FC<SdlcReadMoreCardProps> = ({
  widgetId,
  readingMode,
  filePath,
  language,
  code,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy(widgetId, readingMode);
  const [open, setOpen] = useState(false);

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border overflow-hidden"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:opacity-90"
          style={{ backgroundColor: 'var(--surface-tint)' }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <FileCode2 className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span className="text-sm font-semibold truncate" style={{ color: 'var(--ink)' }}>
              {t('title')}
            </span>
            <span
              className="hidden sm:inline-block rounded-md border px-2 py-0.5 font-mono-tabular text-[11px]"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              {filePath}
            </span>
          </div>
          <span
            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium"
            style={{ color: 'var(--accent)' }}
          >
            <span>{open ? t('hide') : t('show')}</span>
            {open ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </span>
        </button>

        {open && (
          <div
            className="border-t p-4 sm:p-5 space-y-3"
            style={{ borderColor: 'var(--border)' }}
          >
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-prose)' }}>
              {t('desc1')}
            </p>
            {t('desc2') !== 'desc2' && (
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {t('desc2')}
              </p>
            )}
            <EditorialCodeBlock code={code} language={language} />
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};

const CHECKER_SCRIPT_CODE = `#!/bin/bash
# Usage: check.sh <eval.json> <result.json>, from the root of the checkout the run worked in.
name=$(jq -r '.name' "$1")
export EVALS=$(cd "$(dirname "$1")" && pwd)   # a check can call a helper kept beside the eval files
total=$(jq '.checks | length' "$1")
passed=0
report=""

strays() {   # files changed outside the folders and files this eval allows
  git status --porcelain | cut -c4- | while read -r path; do
    jq -e --arg p "$path" 'any(.may_change[]; . as $ok | $p == $ok or ($p | startswith($ok + "/")))' "$1" >/dev/null ||
      echo "       $path"
  done
}

if [ "$(jq -r '.is_error' "$2" 2>/dev/null)" != "false" ]; then   # an empty or broken result file counts as an error
  report="     the run ended in an error: $(jq -r '.result // (.errors | join(", "))' "$2" 2>/dev/null)"$'\\n'
elif [ -n "$(strays "$1")" ]; then
  report="     the run changed files this eval does not allow:"$'\\n'"$(strays "$1")"$'\\n'
else
  for i in $(seq 0 $((total - 1))); do
    check=$(jq -r ".checks[$i].name" "$1")
    cmd=$(jq -r ".checks[$i].run" "$1")
    if out=$(bash -c "$cmd" 2>&1 </dev/null); then
      passed=$((passed + 1))
    else
      report+="     failed: $check"$'\\n'
      [ -n "$out" ] && report+="$(head -3 <<<"$out" | sed 's/^/       /')"$'\\n'
    fi
  done
  if [ -n "$(strays "$1")" ]; then   # code under test must not touch the Makefile or scripts either
    passed=0
    report+="     a check changed files this eval does not allow:"$'\\n'"$(strays "$1")"$'\\n'
  fi
fi

if [ "$passed" -eq "$total" ]; then
  echo "PASS $name ($passed/$total checks)"
else
  echo "FAIL $name ($passed/$total checks)"
  printf '%s' "$report"
  exit 1
fi`;

const LOG_CHECK_CODE = `"""Fails if the status endpoint writes a whole response body to the log. Run from the repo root."""
import importlib.util
import json
import logging
import sys

spec = importlib.util.spec_from_file_location("status", "claims-api/routes/status.py")
status = importlib.util.module_from_spec(spec)
spec.loader.exec_module(status)

lines = []


class Keep(logging.Handler):
    def emit(self, record):
        lines.append(record.getMessage())


logging.getLogger().addHandler(Keep())
logging.getLogger().setLevel(logging.DEBUG)

claim = {"id": "C-1001", "status": "in_review", "next_step": "Call A. Customer on 555 0100",
         "expected_date": "2026-07-01", "received_at": "2026-06-02", "policy_holder_name": "A. Customer",
         "date_of_birth": "1980-01-01", "bank_account": "00-00-00"}
body = status.get_status("C-1001", fetch=lambda claim_id: claim)
found = [line for line in lines if str(body) in line or json.dumps(body) in line]
for line in found:
    print(line)
sys.exit(1 if found else 0)`;

const DETECTION_SCRIPT_CODE = `"""Reads 30 days of hourly readings on stdin as a JSON list, oldest first. Prints the tier the newest one lands in."""
import json
import statistics
import sys

MIN_SIGMA = 0.01   # in the metric's own units, so a flat baseline does not turn every blip into a breach

def above(readings, line, need, out_of):
    """True if at least \`need\` of the last \`out_of\` readings sit above \`line\`."""
    return sum(r > line for r in readings[-out_of:]) >= need


def tier(readings):
    baseline = readings[:-1]   # everything before the newest reading
    if len(baseline) < 24:
        sys.exit("need at least a day of readings before the newest one")
    mean, sigma = statistics.mean(baseline), max(statistics.stdev(baseline), MIN_SIGMA)
    rules = [  # worst first; only the high side matters for an error rate
        ("3sigma", "reading above 3 sigma", above(readings, mean + 3 * sigma, 1, 1)),
        ("2sigma", "reading above 2 sigma", above(readings, mean + 2 * sigma, 1, 1)),
        ("2sigma", "drift: 4 of 5 readings above 1 sigma", above(readings, mean + sigma, 4, 5)),
        ("2sigma", "drift: 8 readings in a row above the mean", above(readings, mean, 8, 8)),
        ("1sigma", "reading above 1 sigma", above(readings, mean + sigma, 1, 1)),
    ]
    for name, rule, tripped in rules:
        if tripped:
            return {"tier": name, "rule": rule, "reading": readings[-1],
                    "mean": round(mean, 4), "sigma": round(sigma, 4)}
    return {"tier": "none", "reading": readings[-1], "mean": round(mean, 4), "sigma": round(sigma, 4)}


if __name__ == "__main__":
    print(json.dumps(tier(json.load(sys.stdin))))`;

export const SdlcEvalCheckerScript: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => (
  <SdlcReadMoreCard
    widgetId="SdlcEvalCheckerScript"
    readingMode={readingMode}
    filePath="evals/check.sh"
    language="bash"
    code={CHECKER_SCRIPT_CODE}
  />
);

export const SdlcEvalLogCheck: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => (
  <SdlcReadMoreCard
    widgetId="SdlcEvalLogCheck"
    readingMode={readingMode}
    filePath="evals/log_bodies.py"
    language="python"
    code={LOG_CHECK_CODE}
  />
);

export const SdlcMetricsDetectionScript: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => (
  <SdlcReadMoreCard
    widgetId="SdlcMetricsDetectionScript"
    readingMode={readingMode}
    filePath="detect.py"
    language="python"
    code={DETECTION_SCRIPT_CODE}
  />
);

export const SdlcDesignPromptCard: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SdlcDesignPromptCard', readingMode);
  const [copied, setCopied] = useState(false);

  const promptText = t('prompt');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border overflow-hidden"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {/* macOS-style window header */}
        <div
          className="flex items-center justify-between border-b px-4 py-2.5"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-tint)',
          }}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span
            className="text-[11px] font-medium uppercase tracking-wider"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t('windowLabel')}
          </span>
        </div>

        {/* Prompt body */}
        <div className="p-4 sm:p-5">
          <p
            className="text-sm sm:text-[15px] leading-[1.68]"
            style={{ color: 'var(--ink-prose)' }}
          >
            {promptText}
          </p>
        </div>

        {/* Footer bar with Copy prompt button */}
        <div
          className="flex items-center justify-end border-t px-4 py-2.5"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-tint)',
          }}
        >
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors hover:opacity-85"
            style={{
              borderColor: copied ? 'var(--success)' : 'var(--border-strong)',
              backgroundColor: copied ? 'var(--success-soft)' : 'var(--surface)',
              color: copied ? 'var(--success)' : 'var(--ink)',
            }}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{t('copied')}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t('copy')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </WidgetFrame>
  );
};
