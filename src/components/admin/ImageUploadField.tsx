import { RotateCcw, Upload } from 'lucide-react';
import { ChangeEvent, useRef, useState } from 'react';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  defaultValue: string;
  onChange: (value: string) => void;
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

export function ImageUploadField({
  label,
  value,
  defaultValue,
  onChange,
  onNotify,
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewError, setPreviewError] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      onNotify('이미지 파일(JPG, PNG, WebP 등)만 업로드할 수 있습니다.', 'info');
      return;
    }

    if (file.size > 2.5 * 1024 * 1024) {
      onNotify('브라우저 저장 용량 보호를 위해 2.5MB 이하의 이미지를 권장합니다.', 'info');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewError(false);
        onChange(reader.result);
        onNotify('이미지가 업로드되어 즉시 반영되었습니다.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-2.5 border border-white/10 bg-black/40 p-4">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-white/85">{label}</label>
        {value !== defaultValue && (
          <button
            type="button"
            onClick={() => {
              setPreviewError(false);
              onChange(defaultValue);
              onNotify('기본 이미지로 복원되었습니다.');
            }}
            className="inline-flex items-center gap-1 text-xs text-white/60 transition-colors hover:text-white"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>기본 이미지 복원</span>
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {/* Preview Thumbnail */}
        <div className="relative h-20 w-32 shrink-0 overflow-hidden border border-white/15 bg-neutral-900">
          {value && !previewError ? (
            <img
              src={value}
              alt={`${label} 미리보기`}
              referrerPolicy="no-referrer"
              onError={() => setPreviewError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[11px] text-white/40">
              미리보기 없음
            </div>
          )}
        </div>

        {/* URL & File Upload Controls */}
        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={value.startsWith('data:') ? '' : value}
            onChange={(e) => {
              setPreviewError(false);
              onChange(e.target.value);
            }}
            placeholder={
              value.startsWith('data:')
                ? '업로드된 로컬 이미지 사용 중 (새 URL 입력 시 교체)'
                : '이미지 URL 입력 (예: https://... 또는 /src/assets/...)'
            }
            className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 text-xs text-white/85 transition-colors hover:border-white/50 hover:bg-white/10"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>로컬 파일 업로드</span>
            </button>
            <span className="text-[11px] text-white/45">JPG · PNG · WebP (2.5MB 이하)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
