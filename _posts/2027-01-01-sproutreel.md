---
layout: post
title: "Sproutreel: from a pile of plant photos to a timelapse"
tags: timelapse python ai
description: How a stalled side project became a working timelapse app in about a day, with Claude Opus 5.6.
image: /assets/pictures/sproutreel.jpg
---

I sprout seedlings in front of a black cloth, and a camera takes a photo of them growing every few minutes, day and night. After about nine days of chia seeds growing, I had 2,441 photos of 24 megapixels each. Now I wanted to put them together in a nice video.

<video controls muted playsinline preload="metadata" width="100%" poster="/assets/sproutreel/poster.jpg">
  <source src="/assets/sproutreel/chia.mp4" type="video/mp4">
</video>
<p class="text-center text-muted"><small>Chia, 28 September to 7 October 2025, made with Sproutreel. Shown here four times faster and smaller than the original.</small></p>

This is the story of [Sproutreel](https://github.com/glrs/sproutreel), the app that turns these photos into videos. It is free, open source, and it runs on Apple silicon Macs and Linux. I started building it using OpenAI's GPT-5 in 2025, and finished it using Anthropic's Claude Opus 5.6, at the end of 2026. Both models were the strongest available from their respective companies at the time of use.

## Why not just use an existing tool?

My criteria were to find something free (this is a hobby project after all), and something that does the basic image processing you would want for a series of timelapse pictures, which are:

* correct accidental moves, such as a nudge to the pot while watering (without mistaking plant growth for such a move)
* remove the flicker (caused by lighting imbalances that might occur from picture to picture)
* turn the cloth behind the plant properly black, without wrinkles and reflections
* overlay the day, the temperature and the humidity on the resulting video

But free or paid, it was hard to find such a tool. Each of these features exists somewhere, but I didn't find one tool that did it all without a lot of manual work. So I decided to build it myself.

## The first attempt, September 2025

The idea of what I wanted was clear. The execution was also clear enough to know this was not an easy task. Since I was not trying to give myself more work for the evenings, and I'd rather have some fun, I decided to vibe-code it and put AI to the test in yet another project.

The project's code-name was `tlpx`, short for *Timelapse Xform* (where "xform" means transform). On paper it had everything: stabilization, deflicker, three ways to remove the background, and a user interface.

In practice, getting the whole thing to work together was hard. GPT-5 at that time could focus on one task quite well, but these were multiple and complex tasks, and small mistakes added up until the pieces no longer fitted together. The nasty part is that nothing crashed. It all looked like it was working relatively okay, and I even created the first video with it, which did not actually look very bad.

However, there were several things that were going wrong under the hood:

* **Stabilization never ran.** The call to OpenCV was missing an argument, it failed on every photo, and the code quietly caught the error and carried on.
* **Most of the frames went missing.** There was a bug that gave ffmpeg a list of pictures without saying how long to show each one. So ffmpeg kept only the first 4 frames, however many photos it was given.
* **Changing the settings did nothing** if the photos had already been processed once.
* **It was slow and hungry.** Every photo was compared with a reference at its full 24 megapixels (this was partly on me not knowing of a better way), and saved as a PNG before the video was made (partly due to each step being independent and having to save state between stages).

At that point I decided to put the project aside.

## The second attempt, December 2026

Anthropic had just doubled the Claude usage allowance for the holidays, so I was on a mission to use it as much as I could. This time I wrote down my decisions and the list of old bugs, and gave them to Claude Opus 5.6. It started with a plan, and tested the riskiest ideas on made-up photos before I had even uploaded a real one. Twenty minutes after I gave it real photos and I said "start building", there was a first real video.

From my first message to a downloadable Mac app, it took about a day. It happened to be Christmas Eve 🎄

What changed most for me is the kind of work I was doing. I wasn't fixing the AI's code. I wasn't fighting its decisions. I was just watching videos and saying things like "there is a jump at 0:31" and "some flickering after 1:00", and getting back an explanation of what caused it, and a fix where one was possible. That is a much more enjoyable way to build something.

![The Sproutreel interface]({{ "/assets/sproutreel/gui.jpg" | relative_url }}){: .img-fluid .rounded}
<p class="text-center text-muted"><small>The interface opens in the browser, but everything runs on your own computer.</small></p>

## What Opus 5.6 made better

Credit where it's due. Goals and taste were mine. The following improvements were worked out and built by Opus 5.6:

**Work on smaller samples first.** Shake and brightness can be measured just as well on a smaller photo that is 1,000 pixels wide. Only the final rendering touches the full-size photo, and only once. The finished frames go straight into the video (the old version first saved every one of them to the disk as a PNG).

I had both versions process the same 20 photos on the same 4-core Linux VM:

| | Old `tlpx` | Sproutreel |
|---|---|---|
| Time for 20 photos | 3 min 51 s | 19 seconds |
| Memory at the peak | 3.7 GB | 2.3 GB |
| Temporary files | 85 MB | none |
| Frames in the video | 4 of 20 | 20 of 20 |

<p class="text-muted"><small>Not a perfectly equal race: the old version also sharpened the photos and kept them at full size, while Sproutreel reduces the grain and makes a 4K video. The memory is for the whole program, ffmpeg included.</small></p>

On my Mac, the whole chia series of 2,440 usable photos becomes an 81-second 4K video (30FPS) in about ten minutes.

**Read the archives as they are.** My timelapse photos are stored in packed `.tar.gz` files. Sproutreel reads them straight from there, so I never have to unpack anything.

**Less grain, smaller video.** These photos were accidentally taken at ISO 12800, which is very noisy. I have since set the camera to a low ISO, but the high ISO pictures made a good test case. Sproutreel averages neighbouring photos, but only where nothing moves, so the leaves stay sharp. The grain dropped to about half. With that and the other fixes in the same round, the video went from 580 MB to 178 MB.

**A smaller app.** The first Mac download was 71 MB, partly because the bundled ffmpeg could do far more than needed. Rebuilding it with only the necessary parts brought it down to 49 MB. On Linux, ffmpeg alone went from 173 MB to 7 MB.

## The challenges

It wasn't all smooth, and some of the problems are interesting on their own.

**Telling growth from an accidental nudge.** A nudged pot or camera should be corrected, but a growing plant should not. In early tests, each photo was lined up with the previous one. The software then mistook growth for movement and slowly followed the plant, so the pot would have drifted across the video. The fix was to compare every photo with one fixed reference and ignore the area where things move. On test photos with a known shake, the average error went from 3.5 pixels to 0.05.

**Black cloth, dark pot.** The first try was a simple filter on brightness, with no mask: whatever was dark turned black. That also erased my dark blue pot, the soil and the thin stems. What worked was a mask: Sproutreel looks at the whole series to find where the bare cloth is, and darkens only that.

![A photo from the camera next to the same photo in the video]({{ "/assets/sproutreel/before-after.jpg" | relative_url }}){: .img-fluid .rounded}
<p class="text-center text-muted"><small>Left: straight from the camera. Right: the same moment in the video.</small></p>

**Flickering.** The first full video of the updated work (using Claude in 2026) had flashes after the first minute. The photos were fine. For 33 of them the alignment had failed, and Claude's code then measured their brightness in the wrong place. After the fix, the biggest jump in the pot's brightness between two frames went down from 48 to 5, on a scale of 255.

**Missing photos.** There are gaps of 16 and 9.5 hours in my series, since I was still testing and adjusting the camera setup at the time. I asked Claude to try to fill in gaps with AI-generated content, on a stretch where I had the real photos to compare with. The result was... "creepy": the sprouts moved with an eerie smoothness, like tiny snakes.

<video controls muted playsinline preload="metadata" width="100%" poster="/assets/sproutreel/ai-fill-poster.jpg">
  <source src="/assets/sproutreel/ai-fill.mp4" type="video/mp4">
</video>
<p class="text-center text-muted"><small>Left: the real photos. Right: the same stretch, with a part filled in by an AI video model.</small></p>

So Sproutreel has no AI-generated pictures. Instead, it can rebuild a few missing photos from the ones before and after the gap. Simply averaging the two would show every leaf twice. So it first works out how each part of the picture moved from one photo to the other (this is called optical flow), shifts both photos to the moment in between, and only then blends them, with the nearer photo counting more. It looks right for up to about five missing photos in a row.

![How Sproutreel rebuilds five missing photos from the two around them]({{ "/assets/sproutreel/rebuild.gif" | relative_url }}){: .img-fluid .rounded}
<p class="text-center text-muted"><small>A close-up from my chia series. Five real photos were hidden, and Sproutreel rebuilt them from the two around them.</small></p>

For longer gaps, you can choose a transition (like a close-up, a fade or a dissolve), start a new video, or simply leave the jump.

**Giving it away properly.** The app includes ffmpeg, which has the GPL licence. If you share it, you also have to offer its exact source code. Claude couldn't find the source for the ready-made Mac version, which was the other reason to rebuild it.

## What is it good for?

I also had Claude look at what else is out there today. There is a lot more than when I started, and several of the free tools appeared only recently. If one of these fits you better, use it:

| If you want to... | Look at |
|---|---|
| Edit raw photos, sunsets, day to night | [LRTimelapse](https://lrtimelapse.com/) (about $127 for private use). Also stabilizes and removes flicker, on Mac and Windows |
| Same as above (LRTimelapse), but free | [Purelapse](https://github.com/Purelapse/purelapse), for Linux and Windows. Can show time, ISO and shutter speed on the video |
| Have full control in a video editor | [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve). Its deflicker and noise reduction need the $295 Studio version |
| Clean up and reframe on Linux | [Timelapse Maker](https://github.com/reelmesh/Timelapse-Maker), free, still a pre-release |
| Just get a video with less flicker | [Photos to Time-Lapse Video](https://flaviocopes.com/apps/photos-to-time-lapse-video/) ($19, Mac and Windows, can add a date stamp) |
| Film a plant, or anything else that changes slowly, with a camera that stays put | [Sproutreel](https://github.com/glrs/sproutreel) |

So removing flicker or shake is nothing special by itself. What I didn't find in any of the others is the combination I needed:

* a dark backdrop that becomes truly black, while a dark subject stays
* temperature and humidity on the frame, as text or gauges
* a choice for each gap in the series
* photos read straight from packed archives

**What it doesn't do:** there is no Windows version, it doesn't read raw photos (JPEG, PNG, TIFF and WebP are fine), and it has no colour editing for day-to-night scenes. It is made to hold the picture still, so it isn't the tool for a camera that pans or slides on purpose. It works with any background, but only dark ones are cleaned up.

**What is not proven yet:** my camera barely moves, so the stabilization works on test photos with a known shake, but hasn't met a really shaky series yet.

## Try it

Download [Sproutreel for Mac](https://github.com/glrs/sproutreel/releases/latest/download/Sproutreel-mac.dmg) (Apple silicon, macOS 15 or newer) or [for Linux](https://github.com/glrs/sproutreel/releases/latest/download/sproutreel-linux-x86_64.tar.gz) (Intel or AMD). The Mac app isn't registered with Apple yet, so the first time you need to click *Open Anyway* in System Settings > Privacy & Security. Then pick a folder of photos and press *Make video*.

The code is on [GitHub](https://github.com/glrs/sproutreel). If you make something with it, I'd love to see it in the comments!

###### This article was also drafted by Claude Opus 5.6 (I told it to give itself some credit :), from my notes and the project's history. I curated it and finalized it thereafter.
