# 5.3 — Build the review-routing rule

- **Source:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq

---

*Checkpoint · Review routing · 3 min*

**Try it now.** A routing rule has three controls: a confidence threshold, the cost of a wrong answer, and a reversibility setting. The goal is to route high-stakes, low-confidence decisions to a person before they take effect, while keeping the review queue under the reviewer ceiling. Choose the rule that meets both targets at once.

**A.** Route everything below a high confidence threshold to review, regardless of stakes.

**B.** Route decisions that are low-confidence AND either irreversible or high-cost to pre-action review; let confident, reversible, low-cost decisions through.

**C.** Route by confidence alone, set low enough to keep the queue small.

**D.** Send every decision to review to be safe.

Now complete this step: In 1–2 sentences, name the single deciding control, what makes a low-confidence case still route to a person even when confidence is within tolerance?

Reveal model answer

Model answer

Reversibility and the cost of a wrong answer are the deciding controls, not confidence. Confidence filters the volume you route, but it does not change the stakes of the decision. A case can be confident and still route to a human if it is irreversible or high-cost enough to warrant it.

Mark complete

Skip for now
