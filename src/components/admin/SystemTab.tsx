import { Check, Copy, Download, RotateCcw, Upload } from 'lucide-react';
import { ChangeEvent, useRef, useState } from 'react';

interface SystemTabProps {
  lastSavedAt: string;
  onExportJson: () => string;
  onImportJson: (jsonText: string) => { ok: boolean; error?: string };
  onResetDefault: () => void;
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

export function SystemTab({
  lastSavedAt,
  onExportJson,
  onImportJson,
  onResetDefault,
  onNotify,
}: SystemTabProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleDownloadJson = () => {
    const json = onExportJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hkonsarang-church-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('설정 백업 JSON 파일이 다운로드되었습니다.');
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(onExportJson());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
      onNotify('전체 설정 JSON이 클립보드에 복사되었습니다.');
    } catch {
      onNotify('클립보드 복사에 실패했습니다.', 'info');
    }
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = onImportJson(reader.result);
        if (res.ok) {
          onNotify('백업 설정을 성공적으로 복원했습니다.');
        } else {
          onNotify(res.error ?? '복원 중 오류가 발생했습니다.', 'info');
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleImportPaste = () => {
    if (!pasteText.trim()) {
      onNotify('복원할 JSON 데이터를 먼저 붙여넣어 주세요.', 'info');
      return;
    }
    const res = onImportJson(pasteText);
    if (res.ok) {
      setPasteText('');
      onNotify('붙여넣은 JSON 설정이 성공적으로 적용되었습니다.');
    } else {
      onNotify(res.error ?? '올바르지 않은 JSON 형식입니다.', 'info');
    }
  };

  return (
    <div className="space-y-8">
      {/* LocalStorage Auto-Save Status */}
      <div className="border border-white/15 bg-black/40 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-white">브라우저 영구 저장 (LocalStorage)</h3>
            <p className="mt-1 text-xs text-white/60">
              모든 수정 사항은 편집 즉시 브라우저에 자동 저장되며 새로고침 후에도 유지됩니다.
            </p>
          </div>
          <span className="font-mono text-xs tabular-nums text-white/75">
            저장됨 · {lastSavedAt}
          </span>
        </div>
      </div>

      {/* JSON Export */}
      <div className="space-y-3 border-t border-white/15 pt-6">
        <h3 className="text-sm font-medium text-white">설정 백업 내보내기 (JSON Export)</h3>
        <p className="text-xs text-white/60">
          현재 교회 홈페이지의 모든 텍스트, 예배시간표, 채널, 디자인 테마, SEO 설정을 JSON 파일로 저장합니다.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-2 bg-white px-4 py-2.5 text-xs font-medium text-black transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>JSON 백업 파일 다운로드</span>
          </button>

          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-xs font-medium text-white/85 transition-colors hover:border-white/60 hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{copied ? '복사 완료' : 'JSON 텍스트 복사'}</span>
          </button>
        </div>
      </div>

      {/* JSON Import */}
      <div className="space-y-3 border-t border-white/15 pt-6">
        <h3 className="text-sm font-medium text-white">설정 복원 가져오기 (JSON Import)</h3>
        <p className="text-xs text-white/60">
          이전에 백업해 둔 JSON 파일을 업로드하거나 내용을 붙여넣어 사이트를 복원합니다.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImportFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>JSON 백업 파일 선택하여 복원</span>
        </button>

        <div className="space-y-2 pt-2">
          <textarea
            rows={4}
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder="또는 백업된 JSON 텍스트를 여기에 붙여넣으세요..."
            className="w-full border border-white/15 bg-neutral-950 p-3 font-mono text-xs text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleImportPaste}
            className="border border-white/20 px-4 py-2 text-xs text-white/85 transition-colors hover:border-white/50 hover:text-white"
          >
            붙여넣은 JSON 적용하기
          </button>
        </div>
      </div>

      {/* Reset to Original Default */}
      <div className="space-y-3 border-t border-white/15 pt-6">
        <h3 className="text-sm font-medium text-white">초기 기본값으로 복원</h3>
        <p className="text-xs text-white/60">
          수정한 모든 콘텐츠, 디자인 테마, SEO 설정을 홍콩온사랑교회 최초 기본 데이터로 되돌립니다.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 border border-red-400/40 px-4 py-2.5 text-xs font-medium text-red-300 transition-colors hover:border-red-400 hover:bg-red-500/10"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>초기 기본값으로 리셋</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 border border-red-400/40 bg-red-950/20 p-3.5">
            <span className="text-xs text-red-200">
              정말 초기 데이터로 되돌리시겠습니까? 현재 수정 내용은 사라집니다.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetDefault();
                  setConfirmReset(false);
                  onNotify('홍콩온사랑교회 초기 기본값으로 복원되었습니다.');
                }}
                className="bg-red-500 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-red-600"
              >
                확인, 초기화
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="border border-white/20 px-3.5 py-1.5 text-xs text-white/80 hover:text-white"
              >
                취소
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
