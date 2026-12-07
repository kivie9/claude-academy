import React, { useRef } from 'react';
import { Download, Upload } from 'lucide-react';
import type { CatalogData } from '../../types/academy';
import { OfflineManagerCard } from '../OfflineManagerCard';

interface NotebookBackupTabProps {
  catalog: CatalogData | null;
  statusMsg: string;
  onExportJson: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
}

export const NotebookBackupTab: React.FC<NotebookBackupTabProps> = ({
  catalog,
  statusMsg,
  onExportJson,
  onImport,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-6">
      <OfflineManagerCard catalog={catalog} />

      <section className="card-elevated p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="font-serif-editorial text-xl font-medium">
            Sao lưu & Khôi phục dữ liệu học tập (.json)
          </h2>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Khi nhập file sao lưu, hệ thống dùng chế độ{' '}
            <strong>gộp thông minh (Smart Merge)</strong> theo thời gian cập nhật, không làm mất
            bài bạn mới học gần đây.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Download className="h-4 w-4" />
            <span>Xuất sao lưu (.json)</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg)',
              color: 'var(--ink)',
            }}
          >
            <Upload className="h-4 w-4" />
            <span>Khôi phục từ file</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => void onImport(e)}
          />
        </div>
      </div>

      {statusMsg && (
        <div
          className="mt-4 rounded-lg px-3.5 py-2.5 text-sm font-medium"
          style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
        >
          {statusMsg}
        </div>
      )}
      </section>
    </div>
  );
};
