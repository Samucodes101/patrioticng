import { useEditor, EditorContent, NodeViewWrapper, ReactNodeViewRenderer, type NodeViewProps, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import BaseImage from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import { Placeholder, CharacterCount } from '@tiptap/extensions';
import { forwardRef, useRef, useState, useEffect } from 'react';
import { toast } from 'sonner';
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  Heading2, Heading3, Heading4, Pilcrow,
  List, ListOrdered, Quote, Minus,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Link as LinkIcon, ImagePlus, Undo2, Redo2, Loader2, Trash2, AlertTriangle,
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

// ─── Image layouts ───────────────────────────────────────────────────────────
// Rendered as <figure data-layout="…">; the matching CSS lives in index.css (.article-body)
// so the editor and the public story page lay images out the same way.
type Layout = 'inline' | 'wide' | 'full' | 'float-left' | 'float-right';

const LAYOUTS: { value: Layout; label: string; title: string }[] = [
  { value: 'inline',      label: 'Inline',     title: 'Inside the text column (resizable)' },
  { value: 'wide',        label: 'Wide',       title: 'Wider than the text column on the public page' },
  { value: 'full',        label: 'Full width', title: 'Edge to edge on the public page' },
  { value: 'float-left',  label: 'Wrap left',  title: 'Float left, text wraps around (stacks on mobile)' },
  { value: 'float-right', label: 'Wrap right', title: 'Float right, text wraps around (stacks on mobile)' },
];

const isResizable = (layout: Layout) => layout === 'inline' || layout === 'float-left' || layout === 'float-right';

const MIN_WIDTH = 120;

// ─── Image node view ─────────────────────────────────────────────────────────
const ImageView = ({ node, updateAttributes, deleteNode, selected, editor, getPos }: NodeViewProps) => {
  const { src, alt, width, layout, caption } = node.attrs as {
    src: string; alt: string; width: number | null; layout: Layout; caption: string;
  };
  const figureRef = useRef<HTMLElement>(null);
  const [liveWidth, setLiveWidth] = useState<number | null>(null);
  // Keeps the caption / alt fields open while typing in them, even if the node loses selection
  const [panelFocused, setPanelFocused] = useState(false);
  const active = selected || panelFocused;
  const resizable = isResizable(layout);

  const columnWidth = () =>
    (figureRef.current?.closest('.ProseMirror') as HTMLElement | null)?.clientWidth ?? 720;

  // Update attributes from a toolbar button and keep the image selected
  const apply = (attrs: Record<string, unknown>) => {
    updateAttributes(attrs);
    const pos = getPos();
    if (typeof pos === 'number') editor.commands.setNodeSelection(pos);
  };

  const setLayout = (next: Layout) => {
    if (next === layout) return;
    if (!isResizable(next)) return apply({ layout: next, width: null });
    if (next !== 'inline' && !width) return apply({ layout: next, width: Math.round(columnWidth() * 0.45) });
    apply({ layout: next });
  };

  const onHandleMouseDown = (e: React.MouseEvent, dir: -1 | 1) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startW = figureRef.current?.offsetWidth ?? width ?? 480;
    // A centred image grows on both sides, so the edge only moves half as far as the width changes
    const factor = layout === 'inline' ? 2 : 1;
    const maxW = layout === 'inline' ? columnWidth() : Math.round(columnWidth() * 0.6);
    let current = startW;

    const onMove = (ev: MouseEvent) => {
      current = Math.round(Math.max(MIN_WIDTH, Math.min(startW + (ev.clientX - startX) * dir * factor, maxW)));
      setLiveWidth(current);
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      setLiveWidth(null);
      apply({ width: current >= columnWidth() - 2 && layout === 'inline' ? null : current });
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const shownWidth = liveWidth ?? width;

  return (
    <NodeViewWrapper
      as="figure"
      ref={figureRef}
      data-layout={layout}
      style={resizable && shownWidth ? { width: `${shownWidth}px` } : undefined}
      className="relative"
    >
      <div className="relative" data-drag-handle>
        <img
          src={src}
          alt={alt || ''}
          draggable={false}
          className={cn(selected && 'outline outline-2 outline-offset-2 outline-blue-500')}
        />

        {!active && !alt && (
          <span className="not-prose absolute top-2 left-2 inline-flex items-center gap-1 rounded bg-amber-100/95 px-1.5 py-0.5 text-[11px] font-medium text-amber-800 shadow-sm">
            <AlertTriangle className="h-3 w-3" /> No alt text
          </span>
        )}
        {!active && (layout === 'wide' || layout === 'full') && (
          <span className="not-prose absolute top-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[11px] font-medium text-white">
            {layout === 'wide' ? 'Wide' : 'Full width'}
          </span>
        )}

        {/* Image toolbar — sits inside the image so it is never clipped */}
        {selected && (
          <div className="not-prose absolute top-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-lg border border-gray-200 bg-white px-1 py-1 shadow-md">
            {LAYOUTS.map(l => (
              <button
                key={l.value}
                type="button"
                title={l.title}
                onMouseDown={e => { e.preventDefault(); setLayout(l.value); }}
                className={cn(
                  'rounded px-2 py-1 text-xs font-medium transition-colors',
                  layout === l.value ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100',
                )}
              >
                {l.label}
              </button>
            ))}
            {resizable && shownWidth && (
              <span className="w-14 text-center text-[11px] tabular-nums text-gray-400">{shownWidth}px</span>
            )}
            <div className="mx-0.5 h-4 w-px bg-gray-200" />
            <button
              type="button"
              title="Remove image"
              aria-label="Remove image"
              onMouseDown={e => { e.preventDefault(); deleteNode(); }}
              className="rounded p-1 text-gray-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Resize handles — left and right edges */}
        {selected && resizable && ([-1, 1] as const).map(dir => (
          <div
            key={dir}
            onMouseDown={e => onHandleMouseDown(e, dir)}
            title="Drag to resize"
            className={cn(
              'absolute top-1/2 z-10 flex h-10 w-3 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-blue-500 bg-white shadow',
              dir === -1 ? '-left-1.5' : '-right-1.5',
            )}
          />
        ))}
      </div>

      {active ? (
        <div
          className="not-prose mt-2 space-y-1.5 font-sans"
          onFocus={() => setPanelFocused(true)}
          onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setPanelFocused(false); }}
        >
          <input
            type="text"
            value={caption}
            onChange={e => updateAttributes({ caption: e.target.value })}
            onKeyDown={e => { if (e.key === 'Enter') e.preventDefault(); }}
            placeholder="Add a caption (optional)"
            className="w-full rounded border border-gray-200 bg-white px-2 py-1 text-center text-sm text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none"
          />
          <input
            type="text"
            value={alt}
            onChange={e => updateAttributes({ alt: e.target.value })}
            onKeyDown={e => { if (e.key === 'Enter') e.preventDefault(); }}
            placeholder="Alt text: describe the image for screen readers and search engines"
            className={cn(
              'w-full rounded border bg-white px-2 py-1 text-xs text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none',
              alt ? 'border-gray-200' : 'border-amber-300',
            )}
          />
        </div>
      ) : (
        caption && <figcaption>{caption}</figcaption>
      )}
    </NodeViewWrapper>
  );
};

// ─── Image extension ─────────────────────────────────────────────────────────
// Serialises to <figure data-layout data-width style><img alt><figcaption/></figure>.
// Still parses the older <img data-float data-align data-width> markup so existing stories load.
const imgOf = (el: HTMLElement) => (el.tagName === 'IMG' ? el : el.querySelector('img'));

const ArticleImage = BaseImage.extend({
  addAttributes() {
    return {
      src:     { default: null, parseHTML: el => imgOf(el)?.getAttribute('src') ?? null },
      alt:     { default: '',   parseHTML: el => imgOf(el)?.getAttribute('alt') ?? '' },
      title:   { default: null, parseHTML: el => imgOf(el)?.getAttribute('title') ?? null },
      caption: {
        default: '',
        parseHTML: el => (el.tagName === 'FIGURE' ? el.querySelector('figcaption')?.textContent?.trim() ?? '' : ''),
      },
      width: {
        default: null,
        parseHTML: el => {
          const w = parseInt(el.getAttribute('data-width') ?? '', 10);
          return Number.isFinite(w) ? w : null;
        },
      },
      layout: {
        default: 'inline',
        parseHTML: el => {
          const layout = el.getAttribute('data-layout');
          if (layout) return layout;
          const legacyFloat = el.getAttribute('data-float');
          return legacyFloat === 'left' ? 'float-left' : legacyFloat === 'right' ? 'float-right' : 'inline';
        },
      },
    };
  },
  parseHTML() {
    return [
      { tag: 'figure', getAttrs: el => ((el as HTMLElement).querySelector('img[src]') ? null : false) },
      { tag: 'img[src]:not([src^="data:"])' },
    ];
  },
  renderHTML({ node }) {
    const { src, alt, title, width, layout, caption } = node.attrs;
    const sized = width && isResizable(layout);
    const figureAttrs = {
      'data-layout': layout,
      ...(sized ? { 'data-width': String(width), style: `width:${width}px` } : {}),
    };
    const img = ['img', { src, alt: alt || '', ...(title ? { title } : {}), loading: 'lazy' }];
    return caption
      ? ['figure', figureAttrs, img, ['figcaption', {}, caption]]
      : ['figure', figureAttrs, img];
  },
  addNodeView() {
    return ReactNodeViewRenderer(ImageView);
  },
});

// Story titles are the page's <h1>, so body headings start at <h2>. Older content may contain <h1>.
const demoteH1 = (html: string) => html.replace(/<(\/?)h1(\s|>)/gi, '<$1h2$2');

const normaliseUrl = (raw: string) => {
  const url = raw.trim();
  if (!url) return '';
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(url)) return url;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(url)) return `mailto:${url}`;
  return `https://${url}`;
};

// ─── Props ────────────────────────────────────────────────────────────────────
interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  onImageUpload?: (file: File) => Promise<string>;
  placeholder?: string;
}

// ─── Toolbar button ──────────────────────────────────────────────────────────
type TBProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean; label: string };

const TB = forwardRef<HTMLButtonElement, TBProps>(({ active, label, className, children, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    title={label}
    aria-label={label}
    aria-pressed={active}
    {...props}
    className={cn(
      'inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-gray-700 transition-colors',
      'hover:bg-gray-200/70 disabled:pointer-events-none disabled:opacity-40',
      active && 'bg-gray-900 text-white hover:bg-gray-800',
      className,
    )}
  >
    {children}
  </button>
));
TB.displayName = 'TB';

const Sep = () => <div className="mx-1 h-5 w-px self-center bg-gray-300" />;

const icon = 'h-4 w-4';

// ─── Link popover ────────────────────────────────────────────────────────────
const LinkButton = ({ editor, open, setOpen }: { editor: Editor; open: boolean; setOpen: (open: boolean) => void }) => {
  const [url, setUrl] = useState('');
  const [newTab, setNewTab] = useState(false);

  // Prefill from the link under the cursor whenever the popover opens (toolbar click or Ctrl+K)
  useEffect(() => {
    if (!open) return;
    const attrs = editor.getAttributes('link');
    setUrl(attrs.href ?? '');
    setNewTab(attrs.target === '_blank');
  }, [open, editor]);

  const applyLink = () => {
    const href = normaliseUrl(url);
    if (!href) return removeLink();
    const target = newTab ? '_blank' : null;
    const chain = editor.chain().focus().extendMarkRange('link');
    if (editor.state.selection.empty && !editor.isActive('link')) {
      chain.insertContent({ type: 'text', text: url.trim(), marks: [{ type: 'link', attrs: { href, target } }] }).run();
    } else {
      chain.setLink({ href, target }).run();
    }
    setOpen(false);
  };

  const removeLink = () => {
    editor.chain().focus().extendMarkRange('link').unsetLink().run();
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <TB active={editor.isActive('link')} label="Link (Ctrl+K)">
          <LinkIcon className={icon} />
        </TB>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80 border-gray-200 bg-white p-3 text-gray-900">
        <div
          className="space-y-3"
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); applyLink(); } }}
        >
          <label className="block text-xs font-medium text-gray-600">
            Link URL
            <input
              autoFocus
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://example.org"
              className="mt-1 w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={newTab} onChange={e => setNewTab(e.target.checked)} />
            Open in a new tab
          </label>
          <div className="flex justify-end gap-2">
            {editor.isActive('link') && (
              <button type="button" onClick={removeLink} className="rounded-md px-3 py-1.5 text-sm text-red-600 hover:bg-red-50">
                Remove link
              </button>
            )}
            <button type="button" onClick={applyLink} className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-800">
              Apply
            </button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────
export default function RichTextEditor({
  value,
  onChange,
  onImageUpload,
  placeholder = 'Tell the story…',
}: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [linkOpen, setLinkOpen] = useState(false);

  // editorProps are bound once, so paste / drop handlers read the latest upload function through a ref
  const insertImagesRef = useRef<(files: File[], pos?: number) => void>(() => {});

  const editor = useEditor({
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: {
          openOnClick: false,
          autolink: true,
          defaultProtocol: 'https',
          HTMLAttributes: { target: null, rel: 'noopener noreferrer' },
        },
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      ArticleImage.configure({ inline: false, allowBase64: false }),
      Placeholder.configure({ placeholder }),
      CharacterCount,
    ],
    content: demoteH1(value),
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class: 'article-body prose prose-lg max-w-none min-h-[360px] text-gray-900 outline-none',
      },
      handlePaste: (_view, event) => {
        const files = Array.from(event.clipboardData?.files ?? []).filter(f => f.type.startsWith('image/'));
        if (!files.length) return false;
        insertImagesRef.current(files);
        return true;
      },
      handleDrop: (view, event, _slice, moved) => {
        if (moved) return false;
        const files = Array.from(event.dataTransfer?.files ?? []).filter(f => f.type.startsWith('image/'));
        if (!files.length) return false;
        event.preventDefault();
        const pos = view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos;
        insertImagesRef.current(files, pos);
        return true;
      },
      handleKeyDown: (_view, event) => {
        // Ctrl/Cmd+K opens the link popover
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
          event.preventDefault();
          setLinkOpen(true);
          return true;
        }
        return false;
      },
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(demoteH1(value), { emitUpdate: false });
    }
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  insertImagesRef.current = async (files: File[], pos?: number) => {
    if (!editor) return;
    if (!onImageUpload) {
      toast.error('Image upload is not available here');
      return;
    }
    for (const file of files) {
      setUploadingCount(c => c + 1);
      try {
        const src = await onImageUpload(file);
        const image = { type: 'image', attrs: { src, alt: '', caption: '', layout: 'inline', width: null } };
        if (typeof pos === 'number') {
          editor.chain().focus().insertContentAt(pos, image).run();
        } else {
          editor.chain().focus().insertContent(image).run();
        }
      } catch (err) {
        toast.error(`Couldn't upload ${file.name}: ${err instanceof Error ? err.message : 'unknown error'}`);
      } finally {
        setUploadingCount(c => c - 1);
      }
    }
  };

  if (!editor) return null;

  const words: number = editor.storage.characterCount.words();
  const minutes = Math.max(1, Math.round(words / 200));
  const chain = () => editor.chain().focus();

  return (
    <div className="rounded-lg border border-gray-300 bg-white shadow-sm">
      {/* ── Toolbar (sticks to the top while scrolling long articles) ── */}
      <div
        role="toolbar"
        aria-label="Formatting"
        className="sticky top-0 z-20 flex flex-wrap items-center gap-0.5 rounded-t-lg border-b border-gray-200 bg-gray-50/95 px-2 py-1.5 backdrop-blur"
      >
        <TB active={editor.isActive('bold')}      onClick={() => chain().toggleBold().run()}      label="Bold (Ctrl+B)"><Bold className={icon} /></TB>
        <TB active={editor.isActive('italic')}    onClick={() => chain().toggleItalic().run()}    label="Italic (Ctrl+I)"><Italic className={icon} /></TB>
        <TB active={editor.isActive('underline')} onClick={() => chain().toggleUnderline().run()} label="Underline (Ctrl+U)"><UnderlineIcon className={icon} /></TB>
        <TB active={editor.isActive('strike')}    onClick={() => chain().toggleStrike().run()}    label="Strikethrough"><Strikethrough className={icon} /></TB>
        <Sep />
        <TB active={editor.isActive('heading', { level: 2 })} onClick={() => chain().toggleHeading({ level: 2 }).run()} label="Heading"><Heading2 className={icon} /></TB>
        <TB active={editor.isActive('heading', { level: 3 })} onClick={() => chain().toggleHeading({ level: 3 }).run()} label="Subheading"><Heading3 className={icon} /></TB>
        <TB active={editor.isActive('heading', { level: 4 })} onClick={() => chain().toggleHeading({ level: 4 }).run()} label="Minor heading"><Heading4 className={icon} /></TB>
        <TB active={editor.isActive('paragraph')} onClick={() => chain().setParagraph().run()} label="Normal text"><Pilcrow className={icon} /></TB>
        <Sep />
        <TB active={editor.isActive('bulletList')}  onClick={() => chain().toggleBulletList().run()}  label="Bulleted list"><List className={icon} /></TB>
        <TB active={editor.isActive('orderedList')} onClick={() => chain().toggleOrderedList().run()} label="Numbered list"><ListOrdered className={icon} /></TB>
        <TB active={editor.isActive('blockquote')}  onClick={() => chain().toggleBlockquote().run()}  label="Quote"><Quote className={icon} /></TB>
        <TB onClick={() => chain().setHorizontalRule().run()} label="Divider"><Minus className={icon} /></TB>
        <Sep />
        <TB active={editor.isActive({ textAlign: 'left' })}    onClick={() => chain().setTextAlign('left').run()}    label="Align left"><AlignLeft className={icon} /></TB>
        <TB active={editor.isActive({ textAlign: 'center' })}  onClick={() => chain().setTextAlign('center').run()}  label="Align centre"><AlignCenter className={icon} /></TB>
        <TB active={editor.isActive({ textAlign: 'right' })}   onClick={() => chain().setTextAlign('right').run()}   label="Align right"><AlignRight className={icon} /></TB>
        <TB active={editor.isActive({ textAlign: 'justify' })} onClick={() => chain().setTextAlign('justify').run()} label="Justify"><AlignJustify className={icon} /></TB>
        <Sep />
        <LinkButton editor={editor} open={linkOpen} setOpen={setLinkOpen} />
        {onImageUpload && (
          <>
            <TB
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingCount > 0}
              label="Insert image (or paste / drop one into the text)"
            >
              {uploadingCount > 0 ? <Loader2 className={cn(icon, 'animate-spin')} /> : <ImagePlus className={icon} />}
            </TB>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={e => {
                const files = Array.from(e.target.files ?? []);
                if (files.length) insertImagesRef.current(files);
                e.target.value = '';
              }}
            />
          </>
        )}
        <Sep />
        <TB onClick={() => chain().undo().run()} disabled={!editor.can().undo()} label="Undo (Ctrl+Z)"><Undo2 className={icon} /></TB>
        <TB onClick={() => chain().redo().run()} disabled={!editor.can().redo()} label="Redo (Ctrl+Shift+Z)"><Redo2 className={icon} /></TB>
      </div>

      {/* ── Writing area — same column width and typography as the public story page ── */}
      <div className="mx-auto max-w-3xl px-6 py-6">
        <EditorContent editor={editor} />
      </div>

      {/* ── Footer ── */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-lg border-t border-gray-100 bg-gray-50 px-3 py-1.5 text-[11px] text-gray-500">
        <span>Click an image to set its layout, caption and alt text. Paste or drop images straight into the text.</span>
        <span className="tabular-nums">
          {uploadingCount > 0 && `Uploading ${uploadingCount}… · `}
          {words.toLocaleString()} words · ~{minutes} min read
        </span>
      </div>
    </div>
  );
}
