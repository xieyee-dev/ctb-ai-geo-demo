# CTB Social Video Downloader Plan

## Goal

Build a multilingual CTB tool page that lets users paste an Instagram, TikTok, or YouTube link and download available public video files. The page should work as both a practical utility and an SEO acquisition page for CTB's digital marketing audience.

Primary URL proposal:

- English: `/en/tools/video-downloader`
- Chinese: `/zh/tools/video-downloader`
- Indonesian: `/id/tools/pengunduh-video`

Recommended public name:

- English: Social Video Downloader
- Chinese: 社媒视频下载器
- Indonesian: Pengunduh Video Sosial

## Product Positioning

This should not look like a heavy SaaS landing page. The strongest downloader pages on the internet are simple utility pages: a clear title, a large input box, a download button, and SEO content below.

CTB's advantage should be layered in after the base utility:

1. Free video link downloader to acquire organic traffic.
2. AI marketing add-ons to convert users into CTB leads.

## MVP Scope

The first version should not call a large language model. Video downloading is a link parsing and media extraction problem, not a language understanding problem.

MVP features:

- Paste one Instagram, TikTok, or YouTube URL.
- Auto-detect platform from the URL.
- Validate supported domains.
- Submit to backend parse API.
- Show video metadata when available: thumbnail, title, platform, duration.
- Show available download formats: MP4, HD if available, audio only only if compliance is acceptable.
- Show clear errors for invalid link, unsupported platform, private content, unavailable video, or rate limit.
- Provide Chinese, English, and Indonesian versions.
- Include FAQ, instructions, SEO copy, and copyright/platform compliance note.

Out of scope for MVP:

- User accounts.
- Bulk downloads.
- Private or login-only content.
- Bypassing platform restrictions.
- AI caption generation.
- AI video analysis.
- Long-term file hosting.

## User Flow

1. User opens the tool page.
2. User pastes a video URL.
3. Frontend detects the platform.
4. User clicks Download.
5. Backend parses the URL and returns available formats.
6. Frontend shows a result card with thumbnail and download buttons.
7. User downloads the file or pastes another link.

## Page Structure

### 1. Hero Tool

Content:

- H1
- Short value proposition
- URL input
- Download button
- Platform chips: Instagram, TikTok, YouTube
- Small compliance line

Design:

- Mobile-first.
- The input and CTA should fit in the first mobile viewport.
- PC max content width around 720-860px for the tool area.
- Keep the visual style clean and utility-focused.

### 2. Result Area

States:

- Empty state: no result yet.
- Loading state: parsing link.
- Success state: thumbnail, title, platform, duration, formats.
- Error state: actionable message and retry input.

Suggested result fields:

- Thumbnail
- Video title
- Platform
- Duration
- Format buttons: MP4, HD, Audio if allowed
- Secondary action: paste another link

### 3. How It Works

Three steps:

1. Copy the video link from Instagram, TikTok, or YouTube.
2. Paste the link into the CTB downloader.
3. Choose an available format and download.

### 4. Platform Sections

Each platform should have its own section for SEO:

- Instagram Video Downloader
- TikTok Video Downloader
- YouTube Video Downloader

Each section should explain supported public links, mobile/desktop support, and limitations.

### 5. FAQ

Recommended questions:

- Is this tool free?
- Do I need to install an app?
- Can I use it on mobile?
- Which platforms are supported?
- Why can some videos not be downloaded?
- Does CTB store my downloaded videos?
- Can I use downloaded videos commercially?
- Is YouTube download supported?

### 6. Compliance Notice

Place near the footer and optionally below the input in short form.

Recommended message:

"Please only download content that you own, have permission to use, or are allowed to save under the relevant platform terms. CTB does not host third-party videos permanently. Users are responsible for complying with platform rules and local laws."

## Multilingual Page Copy

### Chinese

H1:

一键下载 Instagram、TikTok、YouTube 视频

Subtitle:

粘贴视频链接，自动识别平台，选择可用格式并保存到你的设备。

Input placeholder:

粘贴 Instagram / TikTok / YouTube 链接

CTA:

下载

Short compliance:

请仅下载你拥有权利、获得授权或平台允许保存的内容。

How it works:

- 复制视频链接
- 粘贴到输入框
- 选择格式并下载

FAQ sample:

问：这个工具免费吗？
答：基础下载功能免费使用。未来 CTB 可能加入 AI 文案、翻译、广告脚本等增值功能。

问：为什么有些视频不能下载？
答：私密视频、已删除视频、地区限制内容或平台限制内容可能无法解析。

### English

H1:

Download Instagram, TikTok & YouTube Videos

Subtitle:

Paste a video link, detect the platform automatically, and save available formats to your device.

Input placeholder:

Paste an Instagram, TikTok, or YouTube link

CTA:

Download

Short compliance:

Only download content you own, have permission to use, or are allowed to save.

How it works:

- Copy the video link
- Paste it into the downloader
- Choose a format and download

FAQ sample:

Q: Is this tool free?
A: The basic download tool is free. CTB may later add AI-powered caption, translation, and ad script features.

Q: Why are some videos unavailable?
A: Private videos, deleted videos, region-restricted content, or platform-limited content may not be available.

### Indonesian

H1:

Unduh Video Instagram, TikTok & YouTube

Subtitle:

Tempel tautan video, deteksi platform secara otomatis, lalu simpan format yang tersedia ke perangkat Anda.

Input placeholder:

Tempel tautan Instagram, TikTok, atau YouTube

CTA:

Unduh

Short compliance:

Unduh hanya konten yang Anda miliki, yang diizinkan, atau yang boleh disimpan sesuai aturan platform.

How it works:

- Salin tautan video
- Tempel tautan ke alat unduh
- Pilih format dan unduh

FAQ sample:

Q: Apakah alat ini gratis?
A: Fitur unduh dasar gratis. CTB dapat menambahkan fitur AI untuk caption, terjemahan, dan skrip iklan di tahap berikutnya.

Q: Mengapa beberapa video tidak bisa diunduh?
A: Video privat, video yang sudah dihapus, konten dengan batasan wilayah, atau konten yang dibatasi platform mungkin tidak dapat diproses.

## SEO Strategy

Use separate language URLs instead of only client-side language switching.

Chinese keyword targets:

- Instagram 视频下载
- TikTok 视频下载
- YouTube 视频下载
- 在线视频下载器
- 社媒视频下载

English keyword targets:

- Instagram video downloader
- TikTok video downloader
- YouTube video downloader
- online video downloader
- download social media videos

Indonesian keyword targets:

- download video Instagram
- download video TikTok
- download video YouTube
- pengunduh video online
- unduh video media sosial

Structured data:

- WebApplication
- FAQPage
- BreadcrumbList

Metadata pattern:

- Title: Platform keyword + CTB
- Description: Free online downloader, no app installation, mobile and desktop support, compliance-friendly wording.

## Technical Architecture

### Frontend

Recommended stack:

- Existing Vercel/Next.js project.
- Route per language.
- Shared downloader component.
- Static SEO content per language.
- Server action or API route for parsing.

Frontend responsibilities:

- URL input and validation.
- Platform detection.
- Loading and result states.
- Language-specific copy.
- FAQ schema injection.
- Analytics events.

### Backend

API proposal:

`POST /api/video/parse`

Request:

```json
{
  "url": "https://...",
  "locale": "id"
}
```

Response:

```json
{
  "platform": "tiktok",
  "title": "Video title",
  "thumbnail": "https://...",
  "duration": 42,
  "formats": [
    {
      "label": "MP4 HD",
      "type": "video/mp4",
      "quality": "720p",
      "url": "https://..."
    }
  ]
}
```

Error response:

```json
{
  "error": "unsupported_platform",
  "message": "This link is not supported yet."
}
```

Backend requirements:

- Rate limiting per IP.
- Request timeout.
- URL allowlist.
- No private network requests from user-provided URLs.
- No permanent storage of third-party videos.
- Optional Cloudflare Turnstile if abused.

### Parsing Options

Option A: Third-party video parsing API

- Fastest to launch.
- Less engineering work.
- Vendor reliability and cost risk.

Option B: Self-hosted parser with platform-specific extractors

- More control.
- Higher maintenance.
- Platforms change often, so breakage is expected.

Option C: Hybrid

- Start with third-party API.
- Add self-hosted parsing for high-volume platforms later.

Recommendation:

Start with Option C. Use a third-party API or maintained extractor for MVP, keep the backend interface abstract so the parser can be replaced later.

## AI Add-On Roadmap

Large language models should be used only after the downloader proves traffic.

Potential CTB differentiation:

- Generate captions in Chinese, English, and Indonesian.
- Extract key selling points from a video title or transcript.
- Generate TikTok/Reels ad scripts.
- Rewrite captions for local Indonesian audiences.
- Suggest hashtags.
- Translate campaign copy.
- Turn a downloaded video into a campaign brief.

Suggested upgrade CTA:

"Need ad captions for this video? Generate multilingual marketing copy with CTB AI."

## Compliance and Risk

Main risks:

- Copyright infringement.
- Platform terms violations.
- YouTube stream-ripping scrutiny.
- Abuse through automated scraping.

Mitigation:

- Use compliance-friendly wording.
- Do not promise private video downloads.
- Do not market piracy or unauthorized music downloads.
- Avoid aggressive "remove watermark" wording in first version.
- Add rate limiting and abuse protection.
- Keep YouTube support conservative if needed.

Recommended YouTube wording:

"YouTube support depends on video availability and applicable rights. Please only download content you are allowed to save."

## Analytics

Track:

- Page view by language.
- Platform detected.
- Parse submit.
- Parse success.
- Parse error type.
- Download button click.
- AI add-on CTA click.

These events will show whether the page is acquiring traffic and which platform deserves deeper investment.

## Build Phases

### Phase 1: Static Product Page

- Three language routes.
- Tool UI with disabled/mock parsing.
- SEO content, FAQ, compliance notice.
- Analytics.

### Phase 2: Working Parser MVP

- Parse API.
- TikTok and Instagram first.
- YouTube conservative support.
- Rate limit and error handling.

### Phase 3: AI Marketing Layer

- Caption generation.
- Multi-language rewrite.
- Ad script generation.
- Lead capture for CTB services.

## Open Decisions

- Final domain path on CTB site.
- Whether to launch under Vercel subdomain first or CTB production domain.
- Which parser/API provider to use.
- Whether YouTube download is enabled in MVP or initially shown as limited support.
- Whether to add ads, lead capture, or both.
