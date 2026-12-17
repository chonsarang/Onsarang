import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  GREETING_DEFAULT_IMAGE,
  HERO_DEFAULT_IMAGE,
  SERMON_DEFAULT_IMAGE,
  WORSHIP_DEFAULT_IMAGE,
} from '../../data/defaultSiteConfig';
import {
  ChannelIconType,
  SiteConfig,
  SocialChannel,
  WorshipCategory,
  WorshipItem,
} from '../../types/site';
import { ImageUploadField } from './ImageUploadField';

interface ContentEditorTabProps {
  config: SiteConfig;
  onUpdate: (updater: (prev: SiteConfig) => SiteConfig) => void;
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

type SectionKey = 'hero' | 'greeting' | 'worship' | 'channels' | 'footer';

export function ContentEditorTab({ config, onUpdate, onNotify }: ContentEditorTabProps) {
  const [activeSection, setActiveSection] = useState<SectionKey>('hero');

  // New Worship Item Form State
  const [newWorshipName, setNewWorshipName] = useState('');
  const [newWorshipTime, setNewWorshipTime] = useState('');
  const [newWorshipCategory, setNewWorshipCategory] = useState<WorshipCategory>('sunday');
  const [newWorshipNote, setNewWorshipNote] = useState('');

  // New Channel Form State
  const [newChannelName, setNewChannelName] = useState('');
  const [newChannelEnglish, setNewChannelEnglish] = useState('');
  const [newChannelUrl, setNewChannelUrl] = useState('');
  const [newChannelDesc, setNewChannelDesc] = useState('');
  const [newChannelIcon, setNewChannelIcon] = useState<ChannelIconType>('globe');

  const handleAddWorship = () => {
    if (!newWorshipName.trim() || !newWorshipTime.trim()) {
      onNotify('예배 이름과 시간을 모두 입력해 주세요.', 'info');
      return;
    }
    const newItem: WorshipItem = {
      id: `w-${Date.now()}`,
      name: newWorshipName.trim(),
      time: newWorshipTime.trim(),
      category: newWorshipCategory,
      note: newWorshipNote.trim(),
    };
    onUpdate((prev) => ({
      ...prev,
      worship: {
        ...prev.worship,
        items: [...prev.worship.items, newItem],
      },
    }));
    setNewWorshipName('');
    setNewWorshipTime('');
    setNewWorshipNote('');
    onNotify('새 예배 일정이 추가되었습니다.');
  };

  const handleMoveWorship = (index: number, direction: -1 | 1) => {
    onUpdate((prev) => {
      const items = [...prev.worship.items];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= items.length) return prev;
      const [moved] = items.splice(index, 1);
      items.splice(targetIndex, 0, moved);
      return { ...prev, worship: { ...prev.worship, items } };
    });
  };

  const handleDeleteWorship = (id: string) => {
    onUpdate((prev) => ({
      ...prev,
      worship: {
        ...prev.worship,
        items: prev.worship.items.filter((item) => item.id !== id),
      },
    }));
    onNotify('예배 일정이 삭제되었습니다.');
  };

  const handleAddChannel = () => {
    if (!newChannelName.trim() || !newChannelUrl.trim()) {
      onNotify('채널 이름과 URL을 입력해 주세요.', 'info');
      return;
    }
    const newChannel: SocialChannel = {
      id: `ch-${Date.now()}`,
      name: newChannelName.trim(),
      englishName: newChannelEnglish.trim() || 'Online Channel',
      description: newChannelDesc.trim() || '홍콩온사랑교회 온라인 채널입니다.',
      url: newChannelUrl.trim(),
      icon: newChannelIcon,
      visible: true,
    };
    onUpdate((prev) => ({
      ...prev,
      channels: {
        ...prev.channels,
        channels: [...prev.channels.channels, newChannel],
      },
    }));
    setNewChannelName('');
    setNewChannelEnglish('');
    setNewChannelUrl('');
    setNewChannelDesc('');
    onNotify('새 온라인 채널이 추가되었습니다.');
  };

  return (
    <div className="space-y-6">
      {/* Sub-Section Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/15 pb-4">
        {(
          [
            { id: 'hero', label: '기본 · Hero' },
            { id: 'greeting', label: '인사말 · 4대 비전' },
            { id: 'worship', label: '예배시간표' },
            { id: 'channels', label: '온라인 채널' },
            { id: 'footer', label: '푸터 · 연락처' },
          ] as const
        ).map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setActiveSection(sec.id)}
            className={`whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
              activeSection === sec.id
                ? 'bg-white text-black'
                : 'border border-white/15 bg-black/40 text-white/75 hover:border-white/40 hover:text-white'
            }`}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* 1. Basic & Hero */}
      {activeSection === 'hero' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-white/70">교회 이름 (헤더 로고)</label>
              <input
                type="text"
                value={config.churchName}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    churchName: e.target.value,
                    footer: { ...prev.footer, churchName: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2.5 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-white/70">Hero 상단 영문 표기</label>
              <input
                type="text"
                value={config.hero.eyebrow}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, eyebrow: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2.5 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-white/70">Hero 메인 타이틀</label>
            <input
              type="text"
              value={config.hero.title}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, title: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2.5 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-white/70">핵심 비전 키워드 라인</label>
            <input
              type="text"
              value={config.hero.visionLine}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, visionLine: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2.5 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-white/70">Hero 서브 카피</label>
            <textarea
              rows={2}
              value={config.hero.subtitle}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, subtitle: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2.5 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-white/70">첫 번째 버튼 문구</label>
              <input
                type="text"
                value={config.hero.primaryCtaLabel}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, primaryCtaLabel: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-white/70">두 번째 버튼 문구</label>
              <input
                type="text"
                value={config.hero.secondaryCtaLabel}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, secondaryCtaLabel: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
          </div>

          <ImageUploadField
            label="Hero 배경 이미지 (홍콩 도시 야경)"
            value={config.hero.backgroundImage}
            defaultValue={HERO_DEFAULT_IMAGE}
            onChange={(val) =>
              onUpdate((prev) => ({
                ...prev,
                hero: { ...prev.hero, backgroundImage: val },
              }))
            }
            onNotify={onNotify}
          />
        </div>
      )}

      {/* 2. Greeting & 4 Visions */}
      {activeSection === 'greeting' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-white/70">섹션 제목</label>
              <input
                type="text"
                value={config.greeting.sectionTitle}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    greeting: { ...prev.greeting, sectionTitle: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-white/70">우측 요약 문구</label>
              <input
                type="text"
                value={config.greeting.headline}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    greeting: { ...prev.greeting, headline: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-white/70">
              인사말 본문 (줄바꿈으로 문단 구분)
            </label>
            <textarea
              rows={7}
              value={config.greeting.bodyText}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  greeting: { ...prev.greeting, bodyText: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2.5 text-sm leading-relaxed text-white focus:border-white/50 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-white/70">오시는 길 버튼 문구</label>
              <input
                type="text"
                value={config.greeting.directionsLabel}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    greeting: { ...prev.greeting, directionsLabel: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-white/70">교회 오시는 길 유튜브 URL</label>
              <input
                type="url"
                value={config.greeting.directionsUrl}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    greeting: { ...prev.greeting, directionsUrl: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
          </div>

          <ImageUploadField
            label="인사말 · 공동체 이미지"
            value={config.greeting.image}
            defaultValue={GREETING_DEFAULT_IMAGE}
            onChange={(val) =>
              onUpdate((prev) => ({
                ...prev,
                greeting: { ...prev.greeting, image: val },
              }))
            }
            onNotify={onNotify}
          />

          <div>
            <label className="mb-1.5 block text-xs text-white/70">이미지 캡션</label>
            <input
              type="text"
              value={config.greeting.imageCaption}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  greeting: { ...prev.greeting, imageCaption: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>

          <div className="space-y-3 border-t border-white/15 pt-5">
            <h4 className="text-xs font-medium tracking-wider text-white/80">
              4대 핵심 가치 편집 (Worship · Knowing · Sharing · Mission)
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {config.greeting.visions.map((vision, idx) => (
                <div key={vision.id} className="space-y-2 border border-white/15 bg-black/40 p-3.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={vision.english}
                      onChange={(e) => {
                        const val = e.target.value;
                        onUpdate((prev) => {
                          const visions = [...prev.greeting.visions];
                          visions[idx] = { ...visions[idx], english: val };
                          return { ...prev, greeting: { ...prev.greeting, visions } };
                        });
                      }}
                      placeholder="영문 키워드"
                      className="w-1/2 border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white focus:border-white/50 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={vision.korean}
                      onChange={(e) => {
                        const val = e.target.value;
                        onUpdate((prev) => {
                          const visions = [...prev.greeting.visions];
                          visions[idx] = { ...visions[idx], korean: val };
                          return { ...prev, greeting: { ...prev.greeting, visions } };
                        });
                      }}
                      placeholder="한글 소제목"
                      className="w-1/2 border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white focus:border-white/50 focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={vision.description}
                    onChange={(e) => {
                      const val = e.target.value;
                      onUpdate((prev) => {
                        const visions = [...prev.greeting.visions];
                        visions[idx] = { ...visions[idx], description: val };
                        return { ...prev, greeting: { ...prev.greeting, visions } };
                      });
                    }}
                    className="w-full border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white/85 focus:border-white/50 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Worship Schedule CRUD */}
      {activeSection === 'worship' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-white/70">섹션 제목</label>
              <input
                type="text"
                value={config.worship.sectionTitle}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    worship: { ...prev.worship, sectionTitle: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-white/70">섹션 설명</label>
              <input
                type="text"
                value={config.worship.sectionDescription}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    worship: { ...prev.worship, sectionDescription: e.target.value },
                  }))
                }
                className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-white/70">하단 별도 안내 문구 (예: 매월 마지막 주일)</label>
            <input
              type="text"
              value={config.worship.specialNotice}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  worship: { ...prev.worship, specialNotice: e.target.value },
                }))
              }
              placeholder="예: 매월 마지막 주일: 11시 온세대 예배와 순모임이 있습니다."
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>

          <ImageUploadField
            label="예배시간 배경 이미지 (빛으로 표현된 십자가)"
            value={config.worship.backgroundImage}
            defaultValue={WORSHIP_DEFAULT_IMAGE}
            onChange={(val) =>
              onUpdate((prev) => ({
                ...prev,
                worship: { ...prev.worship, backgroundImage: val },
              }))
            }
            onNotify={onNotify}
          />

          {/* Add New Worship Item */}
          <div className="space-y-3 border border-white/20 bg-white/[0.03] p-4">
            <p className="text-xs font-medium text-white">새 예배 · 주중모임 추가</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={newWorshipName}
                onChange={(e) => setNewWorshipName(e.target.value)}
                placeholder="예배명 (예: 젊은이 예배)"
                className="border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
              />
              <input
                type="text"
                value={newWorshipTime}
                onChange={(e) => setNewWorshipTime(e.target.value)}
                placeholder="시간 (예: 02:00 PM)"
                className="border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
              />
              <select
                value={newWorshipCategory}
                onChange={(e) => setNewWorshipCategory(e.target.value as WorshipCategory)}
                className="border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
              >
                <option value="sunday">주일예배</option>
                <option value="weekday">주중모임</option>
              </select>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={newWorshipNote}
                onChange={(e) => setNewWorshipNote(e.target.value)}
                placeholder="간단한 안내 문구 (선택)"
                className="flex-1 border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddWorship}
                className="inline-flex items-center justify-center gap-1.5 bg-white px-4 py-2 text-xs font-medium text-black transition-opacity hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>일정 추가</span>
              </button>
            </div>
          </div>

          {/* Existing Worship List */}
          <div className="space-y-3">
            <p className="text-xs font-medium text-white/75">
              등록된 예배 목록 ({config.worship.items.length}건 · 위아래 버튼으로 순서 조정)
            </p>
            {config.worship.items.map((item, idx) => (
              <div
                key={item.id}
                className="space-y-3 border border-white/15 bg-black/40 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-white/50">
                    #{String(idx + 1).padStart(2, '0')} ·{' '}
                    {item.category === 'sunday' ? '주일예배' : '주중모임'}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMoveWorship(idx, -1)}
                      aria-label="위로 이동"
                      className="p-1.5 text-white/60 transition-colors hover:text-white disabled:opacity-25"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === config.worship.items.length - 1}
                      onClick={() => handleMoveWorship(idx, 1)}
                      aria-label="아래로 이동"
                      className="p-1.5 text-white/60 transition-colors hover:text-white disabled:opacity-25"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteWorship(item.id)}
                      aria-label={`${item.name} 삭제`}
                      className="p-1.5 text-white/50 transition-colors hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      onUpdate((prev) => {
                        const items = [...prev.worship.items];
                        items[idx] = { ...items[idx], name: val };
                        return { ...prev, worship: { ...prev.worship, items } };
                      });
                    }}
                    className="border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white focus:border-white/50 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.time}
                    onChange={(e) => {
                      const val = e.target.value;
                      onUpdate((prev) => {
                        const items = [...prev.worship.items];
                        items[idx] = { ...items[idx], time: val };
                        return { ...prev, worship: { ...prev.worship, items } };
                      });
                    }}
                    className="border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white focus:border-white/50 focus:outline-none"
                  />
                  <select
                    value={item.category}
                    onChange={(e) => {
                      const val = e.target.value as WorshipCategory;
                      onUpdate((prev) => {
                        const items = [...prev.worship.items];
                        items[idx] = { ...items[idx], category: val };
                        return { ...prev, worship: { ...prev.worship, items } };
                      });
                    }}
                    className="border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white focus:border-white/50 focus:outline-none"
                  >
                    <option value="sunday">주일예배</option>
                    <option value="weekday">주중모임</option>
                  </select>
                </div>
                <input
                  type="text"
                  value={item.note ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    onUpdate((prev) => {
                      const items = [...prev.worship.items];
                      items[idx] = { ...items[idx], note: val };
                      return { ...prev, worship: { ...prev.worship, items } };
                    });
                  }}
                  placeholder="부가 설명"
                  className="w-full border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white/80 focus:border-white/50 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Online Channels */}
      {activeSection === 'channels' && (
        <div className="space-y-6">
          {/* Featured YouTube Widget Editor */}
          <div className="space-y-3 border border-white/15 bg-black/40 p-4">
            <h4 className="text-xs font-medium text-white">유튜브 대표 설교 · 실황 위젯</h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={config.channels.featuredTitle}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    channels: { ...prev.channels, featuredTitle: e.target.value },
                  }))
                }
                placeholder="위젯 제목"
                className="border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
              />
              <input
                type="text"
                value={config.channels.featuredUrl}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    channels: { ...prev.channels, featuredUrl: e.target.value },
                  }))
                }
                placeholder="유튜브 채널 또는 최신 설교 URL"
                className="border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
              />
            </div>
            <textarea
              rows={2}
              value={config.channels.featuredDescription}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  channels: { ...prev.channels, featuredDescription: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
            />
            <ImageUploadField
              label="유튜브 위젯 썸네일"
              value={config.channels.featuredThumbnail}
              defaultValue={SERMON_DEFAULT_IMAGE}
              onChange={(val) =>
                onUpdate((prev) => ({
                  ...prev,
                  channels: { ...prev.channels, featuredThumbnail: val },
                }))
              }
              onNotify={onNotify}
            />
          </div>

          {/* Add Channel */}
          <div className="space-y-3 border border-white/20 bg-white/[0.03] p-4">
            <p className="text-xs font-medium text-white">새 온라인 채널 추가</p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <input
                type="text"
                value={newChannelName}
                onChange={(e) => setNewChannelName(e.target.value)}
                placeholder="채널명 (예: 인스타그램)"
                className="border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
              />
              <input
                type="text"
                value={newChannelEnglish}
                onChange={(e) => setNewChannelEnglish(e.target.value)}
                placeholder="영문 부제"
                className="border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
              />
              <select
                value={newChannelIcon}
                onChange={(e) => setNewChannelIcon(e.target.value as ChannelIconType)}
                className="border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
              >
                <option value="youtube">YouTube</option>
                <option value="kakao">KakaoTalk</option>
                <option value="facebook">Facebook</option>
                <option value="instagram">Instagram</option>
                <option value="globe">웹사이트/기타</option>
              </select>
            </div>
            <input
              type="url"
              value={newChannelUrl}
              onChange={(e) => setNewChannelUrl(e.target.value)}
              placeholder="링크 URL (https://...)"
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
            />
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                value={newChannelDesc}
                onChange={(e) => setNewChannelDesc(e.target.value)}
                placeholder="채널 설명"
                className="flex-1 border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-white/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddChannel}
                className="inline-flex items-center justify-center gap-1.5 bg-white px-4 py-2 text-xs font-medium text-black hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>채널 추가</span>
              </button>
            </div>
          </div>

          {/* Existing Channels */}
          <div className="space-y-3">
            {config.channels.channels.map((ch, idx) => (
              <div key={ch.id} className="space-y-2.5 border border-white/15 bg-black/40 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-white">
                    {ch.name}{' '}
                    <span className="text-white/45">({ch.visible ? '표시 중' : '숨김'})</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdate((prev) => {
                          const channels = [...prev.channels.channels];
                          channels[idx] = { ...channels[idx], visible: !channels[idx].visible };
                          return { ...prev, channels: { ...prev.channels, channels } };
                        });
                      }}
                      aria-label={ch.visible ? '채널 숨기기' : '채널 표시하기'}
                      className="inline-flex items-center gap-1 border border-white/15 px-2 py-1 text-[11px] text-white/75 hover:border-white/40 hover:text-white"
                    >
                      {ch.visible ? (
                        <>
                          <Eye className="h-3 w-3" aria-hidden="true" />
                          <span>표시</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3 w-3" aria-hidden="true" />
                          <span>숨김</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdate((prev) => ({
                          ...prev,
                          channels: {
                            ...prev.channels,
                            channels: prev.channels.channels.filter((item) => item.id !== ch.id),
                          },
                        }));
                        onNotify('채널이 삭제되었습니다.');
                      }}
                      aria-label={`${ch.name} 삭제`}
                      className="p-1.5 text-white/50 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={ch.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      onUpdate((prev) => {
                        const channels = [...prev.channels.channels];
                        channels[idx] = { ...channels[idx], name: val };
                        return { ...prev, channels: { ...prev.channels, channels } };
                      });
                    }}
                    className="border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white focus:border-white/50 focus:outline-none"
                  />
                  <input
                    type="url"
                    value={ch.url}
                    onChange={(e) => {
                      const val = e.target.value;
                      onUpdate((prev) => {
                        const channels = [...prev.channels.channels];
                        channels[idx] = { ...channels[idx], url: val };
                        return { ...prev, channels: { ...prev.channels, channels } };
                      });
                    }}
                    className="border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white focus:border-white/50 focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={ch.description}
                  onChange={(e) => {
                    const val = e.target.value;
                    onUpdate((prev) => {
                      const channels = [...prev.channels.channels];
                      channels[idx] = { ...channels[idx], description: val };
                      return { ...prev, channels: { ...prev.channels, channels } };
                    });
                  }}
                  className="w-full border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-xs text-white/85 focus:border-white/50 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Footer Info */}
      {activeSection === 'footer' && (
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-white/70">교회 영문명칭</label>
            <input
              type="text"
              value={config.footer.englishName}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  footer: { ...prev.footer, englishName: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-white/70">교회 주소</label>
            <input
              type="text"
              value={config.footer.address}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  footer: { ...prev.footer, address: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-white/70">교회 전화</label>
            <input
              type="text"
              value={config.footer.contactInfo}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  footer: { ...prev.footer, contactInfo: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-white/70">공식 이메일</label>
            <input
              type="email"
              value={config.footer.email}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  footer: { ...prev.footer, email: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-white/70">저작권 (Copyright)</label>
            <input
              type="text"
              value={config.footer.copyright}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  footer: { ...prev.footer, copyright: e.target.value },
                }))
              }
              className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
