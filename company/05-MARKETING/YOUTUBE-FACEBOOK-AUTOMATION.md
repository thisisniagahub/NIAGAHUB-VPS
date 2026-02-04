# 📺 YOUTUBE + FACEBOOK AUTOMATION

**Complete Automation for Video & Social Platforms**

---

## 📊 PLATFORM SPECIFICATIONS

### YouTube (2026 Algorithm)

```
ALGORITHM SECRETS:
├── First 48 hours = CRITICAL for recommendations
├── Watch time > Views (optimize for retention)
├── CTR target: 4-10% (thumbnail + title)
├── Average view duration: 50%+ of video length
├── Posting time: 2-4 PM local (weekdays)
├── Shorts: Post 3-5x daily for algorithm favor
├── Long-form: 1-2x per week
└── Community posts: Daily engagement boost

VIDEO TYPES (By Performance):
├── Shorts (60 sec) - Highest reach, lower monetization
├── Medium (8-15 min) - Best for monetization
├── Long (20-45 min) - Deep engagement
└── Live - Algorithm boost + real-time connection

RETENTION HOOKS:
├── "Wait for this..."
├── "At the end I'll show you..."
├── Chapter markers increase watch time
├── Pattern interrupts every 30 seconds
└── Open loops throughout video
```

### Facebook (2026 Algorithm)

```
ALGORITHM SECRETS:
├── Reels = 10x reach vs static posts
├── Native video = 3x reach vs links
├── First 3 seconds = hook or die
├── Comments > Shares > Reactions
├── Groups > Pages for organic reach
├── Live video = 6x engagement
└── Posting sweet spots: 9AM, 1PM, 7PM

CONTENT TYPES (By Performance):
├── Reels (15-60 sec) - Highest reach
├── Native video (3-5 min) - Good engagement
├── Carousel images - High saves
├── Photo + text - Steady performance
├── Text-only - Engagement starter
└── Live - Algorithm priority
```

---

## 🤖 YOUTUBE AUTOMATION SYSTEM

### Content Pipeline

```yaml
YOUTUBE AUTOMATION STACK:

1. SCRIPT GENERATOR (Weekly)
   INPUT: Trending topics, competitor analysis
   PROCESS: 
     - AI generates 7 video scripts
     - Includes hooks, chapters, CTAs
   OUTPUT: Ready-to-record scripts

2. THUMBNAIL GENERATOR
   INPUT: Video title, topic
   PROCESS:
     - Stable Diffusion generates 3 options
     - Add text overlay with Canva API
     - A/B test variants
   OUTPUT: Click-worthy thumbnails

3. VIDEO OPTIMIZER
   INPUT: Raw video file
   PROCESS:
     - Auto-transcribe with Whisper
     - Generate chapters from transcript
     - Create description with keywords
     - Generate tags
   OUTPUT: SEO-optimized metadata

4. SCHEDULER
   INPUT: Optimized videos
   PROCESS:
     - Schedule for optimal times
     - Set premiere if applicable
     - Prepare community post
   OUTPUT: Scheduled content

5. SHORTS REPURPOSER
   INPUT: Long-form video
   PROCESS:
     - AI identifies viral moments
     - Auto-clip best 60-sec segments
     - Add captions, effects
   OUTPUT: 3-5 Shorts per video
```

### n8n YouTube Workflow

```json
{
  "name": "YouTube Content Pipeline",
  "nodes": [
    {
      "id": "1",
      "name": "Weekly Script Trigger",
      "type": "Schedule",
      "params": { "cron": "0 6 * * 0" }
    },
    {
      "id": "2",
      "name": "Get Trending Topics",
      "type": "HTTP Request",
      "params": {
        "url": "https://www.googleapis.com/youtube/v3/videos",
        "qs": { 
          "part": "snippet",
          "chart": "mostPopular",
          "regionCode": "MY",
          "maxResults": 50
        }
      }
    },
    {
      "id": "3",
      "name": "Generate Scripts",
      "type": "HTTP Request",
      "params": {
        "url": "http://localhost:11434/api/generate",
        "body": {
          "model": "llama3.1:70b",
          "prompt": "Write 7 YouTube video scripts based on these trends: {{$json.items}}\n\nFor each script include:\n1. Hook (first 5 seconds)\n2. Intro (promise value)\n3. Main content (5-7 points)\n4. CTA mid-video\n5. Outro with subscribe\n6. Suggested title (CTR optimized)\n7. Description with keywords\n8. 15 tags"
        }
      }
    },
    {
      "id": "4",
      "name": "Generate Thumbnails",
      "type": "HTTP Request",
      "params": {
        "url": "http://localhost:7860/sdapi/v1/txt2img",
        "body": {
          "prompt": "youtube thumbnail, professional, {{$json.topic}}, eye-catching, vibrant colors, clean background",
          "width": 1280,
          "height": 720
        }
      }
    },
    {
      "id": "5",
      "name": "Save to Notion",
      "type": "Notion",
      "params": {
        "databaseId": "{{$env.NOTION_YOUTUBE_DB}}",
        "properties": {
          "Title": "{{$json.title}}",
          "Script": "{{$json.script}}",
          "Thumbnail": "{{$json.thumbnail}}",
          "Status": "Ready to Record"
        }
      }
    }
  ]
}
```

### YouTube Shorts Automation

```json
{
  "name": "Shorts Auto-Creator",
  "nodes": [
    {
      "id": "1",
      "name": "New Video Webhook",
      "type": "Webhook",
      "params": { "path": "/new-youtube-video" }
    },
    {
      "id": "2",
      "name": "Download Video",
      "type": "HTTP Request",
      "params": { "url": "{{$json.video_url}}" }
    },
    {
      "id": "3",
      "name": "Transcribe",
      "type": "HTTP Request",
      "params": {
        "url": "http://localhost:9000/asr",
        "body": { "audio": "{{$json.audio}}" }
      }
    },
    {
      "id": "4",
      "name": "Find Viral Moments",
      "type": "HTTP Request",
      "params": {
        "url": "http://localhost:11434/api/generate",
        "body": {
          "model": "llama3.1:8b",
          "prompt": "Analyze this transcript and find 5 best moments for viral Shorts (60 sec max):\n{{$json.transcript}}\n\nFor each moment:\n- Start timestamp\n- End timestamp\n- Hook text\n- Why it's viral-worthy"
        }
      }
    },
    {
      "id": "5",
      "name": "Auto-Clip Shorts",
      "type": "Code",
      "params": {
        "code": "// Use ffmpeg to clip segments"
      }
    },
    {
      "id": "6",
      "name": "Schedule Shorts",
      "type": "YouTube",
      "params": {
        "operation": "uploadVideo",
        "categoryId": "22",
        "privacyStatus": "private",
        "publishAt": "{{$json.optimal_time}}"
      }
    }
  ]
}
```

---

## 📘 FACEBOOK AUTOMATION SYSTEM

### Content Pipeline

```yaml
FACEBOOK AUTOMATION STACK:

1. CONTENT ADAPTER
   INPUT: Existing content from other platforms
   PROCESS:
     - Adapt format for Facebook
     - Optimize for native algorithm
     - Add FB-specific hooks
   OUTPUT: Facebook-ready content

2. REELS CREATOR
   INPUT: Long videos, trending audios
   PROCESS:
     - AI selects best clips
     - Match trending sounds
     - Add captions
   OUTPUT: Viral Reels

3. GROUP SCHEDULER
   INPUT: Approved content
   PROCESS:
     - Cross-post to relevant groups
     - Stagger timing
     - Track group rules
   OUTPUT: Multi-group distribution

4. LIVE SCHEDULER
   INPUT: Weekly live topics
   PROCESS:
     - Schedule recurring lives
     - Prepare talking points
     - Set up reminders
   OUTPUT: Regular live presence

5. ENGAGEMENT BOT
   INPUT: Incoming comments
   PROCESS:
     - AI categorizes
     - Auto-respond appropriately
     - Flag for human review
   OUTPUT: Active engagement
```

### n8n Facebook Workflow

```json
{
  "name": "Facebook Content Automation",
  "nodes": [
    {
      "id": "1",
      "name": "Daily Trigger",
      "type": "Schedule",
      "params": { "cron": "0 8 * * *" }
    },
    {
      "id": "2",
      "name": "Get Content from Notion",
      "type": "Notion",
      "params": {
        "operation": "query",
        "databaseId": "{{$env.NOTION_CONTENT_DB}}",
        "filter": { "Status": "Approved", "Platform": "Facebook" }
      }
    },
    {
      "id": "3",
      "name": "Post to Facebook Page",
      "type": "HTTP Request",
      "params": {
        "url": "https://graph.facebook.com/v18.0/{{$env.FB_PAGE_ID}}/feed",
        "method": "POST",
        "body": {
          "message": "{{$json.content}}",
          "access_token": "{{$env.FB_ACCESS_TOKEN}}"
        }
      }
    },
    {
      "id": "4",
      "name": "Post to Groups",
      "type": "Loop",
      "params": {
        "items": "{{$json.target_groups}}",
        "operation": "HTTP Request",
        "url": "https://graph.facebook.com/v18.0/{{$item}}/feed"
      }
    },
    {
      "id": "5",
      "name": "Update Notion Status",
      "type": "Notion",
      "params": {
        "operation": "update",
        "properties": { "Status": "Published" }
      }
    }
  ]
}
```

### Facebook Reels Automation

```json
{
  "name": "Facebook Reels Creator",
  "nodes": [
    {
      "id": "1",
      "name": "Daily Reels Trigger",
      "type": "Schedule",
      "params": { "cron": "0 12 * * *" }
    },
    {
      "id": "2",
      "name": "Get Video Content",
      "type": "Notion",
      "params": {
        "filter": { "Type": "Video", "Reel_Created": false }
      }
    },
    {
      "id": "3",
      "name": "Create Reel Clip",
      "type": "Code",
      "params": {
        "code": "// Extract 15-60 sec viral segment"
      }
    },
    {
      "id": "4",
      "name": "Add Trending Audio",
      "type": "HTTP Request",
      "params": {
        "url": "{{$env.AUDIO_API}}/trending"
      }
    },
    {
      "id": "5",
      "name": "Upload Reel",
      "type": "HTTP Request",
      "params": {
        "url": "https://graph.facebook.com/v18.0/{{$env.FB_PAGE_ID}}/video_reels",
        "method": "POST"
      }
    }
  ]
}
```

---

## 📊 CROSS-PLATFORM CONTENT REPURPOSING

```
ONE PIECE OF CONTENT → 10+ POSTS

ORIGINAL: 1 YouTube Video (15 min)
    │
    ├── 5 YouTube Shorts (60 sec each)
    ├── 3 Facebook Reels
    ├── 3 Instagram Reels  
    ├── 5 TikToks
    ├── 1 LinkedIn article
    ├── 10 Twitter/X posts
    ├── 3 Carousel posts
    └── Quote graphics

WORKFLOW:
1. Record long-form video
2. AI transcribes
3. AI identifies viral moments
4. Auto-generate all formats
5. Schedule across platforms
6. Track and optimize
```

---

## 🛡️ PLATFORM LIMITS & SAFETY

```
YOUTUBE:
├── Shorts: No limit (3-5/day recommended)
├── Long videos: 1-2/week optimal
├── Community posts: 1-2/day
├── Comments: No hard limit
└── Playlists: Update weekly

FACEBOOK:
├── Page posts: 3-5/day max
├── Group posts: 1-2/group/day
├── Reels: 3-5/day
├── Stories: 5-10/day
├── Live: 1/day max
└── Comments: Use delays (30-60 sec)

AUTO-POSTING RULES:
├── Always vary content (no duplicates)
├── Use random delays between posts
├── Mix content types
├── Monitor for bans/warnings
└── Keep 20% human-posted content
```

---

## 🎯 YOUTUBE SCRIPT TEMPLATES

### Hook Templates (First 5 Seconds)

```
1. QUESTION HOOK
"Nak tahu macam mana [achieved result] dalam [timeframe]?"

2. BOLD STATEMENT
"Ramai orang buat [common mistake] - jangan jadi macam mereka."

3. RESULT HOOK  
"Dalam video ni, saya akan tunjuk [specific result]."

4. CURIOSITY GAP
"Ada satu rahsia yang [big names] tak bagitahu..."

5. STORY HOOK
"Dulu saya [pain point]. Sekarang [transformation]."
```

### Video Structure Template

```
0:00 - HOOK (5 sec)
└── Stop the scroll, hook attention

0:05 - PROMISE (15 sec)
└── What viewer will learn/gain

0:20 - INTRO (10 sec)
└── Subscribe CTA + brief intro

0:30 - CONTENT (8-12 min)
├── Point 1 + example
├── Point 2 + example
├── Point 3 + example
├── Point 4 + example
└── Point 5 + example

10:00 - MID-ROLL CTA (30 sec)
└── Like, comment, subscribe reminder

10:30 - BONUS TIP
└── Extra value to reward viewers

11:00 - SUMMARY (1 min)
└── Recap key points

12:00 - OUTRO (30 sec)
└── Next video teaser + subscribe
```

---

**AUTOMATE YOUTUBE & FACEBOOK = PASSIVE REACH MACHINE**
