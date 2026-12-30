---
layout: post
title: "Could I make a game using only ChatGPT?"
tags: chat-gpt game-dev
description: "I started GiggleLand in 2023 with no game development experience. Three years later, I gave ChatGPT one more prompt."
image: /assets/pictures/giggleland-jump.jpg
image_line: /assets/pictures/giggleland-jump-line.jpg
pencil: light
---

In May 2023, I ended a draft of this post with “I can’t wait to share more updates with you in the future.”

Well, as usual, that took a while. :)

Back then, I was quite happy that I had managed to get the main character to jump. Three years later, I was trying to get the sound of the jump to play at the same time. The character would jump as soon as I pressed the key. The sound would follow almost a second later.

Before putting GiggleLand aside for the second time, I asked Codex whether it felt confident trying another game engine or whether I should simply write the blog post. It suggested I write the blog post.

By the time I got around to writing it, I had tried one more model and the game was finished.

Here’s how it turned out. You might want to turn the sound on. :)

<video controls playsinline preload="metadata" poster="/assets/giggleland/trailer.jpg" style="width: 100%; height: auto" src="/assets/giggleland/trailer.mp4" aria-label="GiggleLand gameplay with sound and music"></video>

## Why a game?

I started using ChatGPT almost as soon as it came out, both for work and to experiment with it. I’m a software developer, so when I asked for help with my own projects, I could usually tell whether a suggestion made sense.

What I wanted to find out was how far I could get with its help in a field I knew very little about.

I had always been curious about game development, but since I had no plans to become a game developer, I had never found the time to give it a try. Here was my excuse. :)

I decided to make a simple 2D platform game in Python, relying entirely on ChatGPT for guidance.

## April 2023 · Getting started with GPT-4

I started by asking ChatGPT (using GPT-4, the latest OpenAI model at the time) to help me with the story. It suggested a young adventurer on a quest to “restore balance and save their homeland from darkness”. I asked for something a little more cheerful and humorous.

That’s how we ended up with Dr. Gloom, who trapped all the happiness and laughter in the world inside magical stones and scattered them around. The player would collect the stones, gradually bringing the world back to life.

Incidentally, ChatGPT originally called them *Gigglespheres*. I suggested *Giggle-stones*. We eventually settled on *Gigglestones*.

ChatGPT also made a few suggestions about the setting.

> The levels could include a candy-themed forest, a beach with dancing palm trees, or a city made of musical instruments.

All three made it into the game.

I went with Pygame. ChatGPT would give me a piece of code. I would run it and, quite often, paste the error back into the chat. Collision detection took quite a few iterations. At one point, the character would hover a pixel or two above the platform and sink halfway through it when I pressed the crouch key.

GPT-4 was quite good at solving the immediate problem, and it rarely took into account what I might want to add next. Almost everything went into the main game loop, which soon became unmanageable. Each new feature seemed to require yet another round of refactoring.

As the project grew, ChatGPT also started referring to functions that didn’t exist. At one point it suggested calling `score.reset()`. There was no such function in `score.py`.

By the end of April, the game had scrolling levels, platforms, spikes, Gigglestones to collect and a little heart for each remaining life. I started writing this post in May. My next commit to the game was almost three years later...

## April 2026 · GPT-5.4 and GPT-5.5

This time I was using OpenAI's Codex. I gave GPT-5.4 access to the GitHub repository, described the original idea and asked it to pick it up from where I had left it.

Within a couple of days, I could play through all three stages, talk to characters, turn some of them into helpers and save my progress. Codex was making changes directly in the repository and opening pull requests. I would pull the changes, play the game and send back screenshots and feedback.

For example, after one of the improvements to the jumping mechanics, I could no longer jump. As soon as the game started, the character fell through the platform... I almost gave up again :)

On April 23, OpenAI started rolling out GPT-5.5, and I decided to give GiggleLand another shot. The falling through problem was solved. By the following day, I realised they had also recently released their very strong ChatGPT Images 2 model, so I started working on the graphics.

Once the new sprites were in place, I noticed something familiar. The character was hovering slightly above the platform again. This time it was just a matter of positioning the image. I ended up moving it down another three pixels myself.

### How long does a jump take?

A while later I had added some sound effects, but I noticed a delay. I figured it would be easier for me to adjust the timing while playing the game, so I asked GPT-5.5 to show me where I could adjust the timing.

In one of my tests, the character jumped at 8714 ms and landed at 9339 ms. That’s 625 ms in the air. With a delay of almost a second, I could hear the jump *after* the character had landed.

GPT-5.5 suggested loading all the sounds at startup and using a smaller audio buffer. It changed the way the game initialized Pygame’s audio mixer and showed me which value to adjust. I tried 512, 256, 128 and 64 samples. Hardly any difference.

Another possibility GPT-5.5 brought up was whether the sound files had a bit of silence at the beginning of the clip. That was easy to verify. I played the sounds in two different media players. Both played the sounds immediately, so that theory was debunked.

Next, I tried the two Linux audio drivers it suggested. With one of them I got no sound at all and had to kill the process to close the game. The other made no difference.

GPT-5.5 then came up with the idea of playing a nearly silent sound in a loop to keep the audio system active. I tried that version and estimated that the delay had improved by about 30–40%. Better, but I could still hear it...

I left the pull request with the sound effects open and put the project aside.

## December 2026 · GPT-6.3 Astra

2026 was a crazy year for AI, and June was the turning point. Anthropic released Claude Fable 5, OpenAI previewed GPT-5.6 Sol later that month, and GPT-6 Astra followed a few months later. The frontier lab race had escalated. With each new release, YouTube was flooded by what people could build with those models just in a few prompts, and playable 3D games were used as an unofficial benchmark, putting the models to the test.

By December, people were using GPT-6.3 Astra to build entire 3D worlds you could explore in a browser. Have a look at OpenAI's [Afterlight](https://developers.openai.com/blog/building-afterlight-with-astra), for example (and come back, I'll be waiting).

In April, I would have been quite happy to get a sound effect to play on time. Eight months later, I was looking at these games and thinking that Astra would be way overqualified for a little 2D platformer like GiggleLand.

That was the right time to pick up GiggleLand again, though the challenge had changed. The new challenge was, could I finish the entire game with just one prompt?

I asked GPT-6.3 Astra in Codex to read the story, stay true to it and take the game as far as it could, preferably all the way to the end. I left it up to Astra to decide whether to build on the existing code or rewrite it.

That was the extent of my technical guidance this time around.

Astra went through the Python prototype and built a browser game using JavaScript, Canvas and Web Audio. It reused artwork and sound effects we already had, added music and gave the story an ending.

Remember the city made of musical instruments? In Melody Metropolis, the rooftops are piano keys. You play them by landing on them.

It also added a fourth chapter, Dr. Gloom’s clocktower, and the ability to use "laughter" to jump a little higher and to calm the "storm clouds". You also need the "laughter" trick to help the very person you have been chasing, Dr. Gloom.

Another big, and slightly more technical, difference was in the testing. Astra wrote an automated test that played through all four chapters in Chrome, collecting every Gigglestone and every star. I asked for none of that.

Where did the tests help? They caught a bug Astra had introduced itself. If you happened to be standing at the gate when you cleared the last storm cloud, you could miss Dr. Gloom’s closing dialogue. Astra found the problem, fixed it and added another test to make sure it wouldn’t happen again.

I think this is where the progress in both the models and the tools becomes most apparent. The last time I used Codex for GiggleLand, I had to send screenshots to explain that I was falling through the very first platform. Now I was reading about a bug Codex had already fixed in the last few seconds of a game I hadn’t even played yet.

From my end, Astra had essentially finished GiggleLand in one shot.

## Does it count if it isn’t Python?

I let Astra pick how to go about finishing the game. It read through everything. One of the things it found was that at the very beginning I had requested that the game is playable through my GitHub page. A Python game needs to be hosted somewhere else (e.g. on streamlit.io), which adds extra complications. When Astra picked JavaScript, it enabled the entire game to fit in a single HTML file, which you can now play directly on this page, or download and play it locally, offline, in your browser. The code is on [GitHub](https://github.com/glrs/GiggleLand).

{% include game.html title="GiggleLand" file="/assets/giggleland/giggleland.html" image="/assets/pictures/giggleland.jpg" line="/assets/pictures/giggleland-line.jpg" pencil="light" %}

So if the question is whether I finished the very **Python** game I started in 2023, the answer is no. I never resolved the sound issue in the Pygame version.

If the question is whether I can make a game with zero experience in game development, relying solely on ChatGPT for help, as far as I’m concerned, the answer is yes.

Would more combat, tougher bosses, longer levels and more characters make GiggleLand more interesting to play? Most likely. Though I started GiggleLand to see how far I could get with ChatGPT. I have my answer and I’m quite happy to leave it here.

Which means I can finally change one more sentence in that old draft.

<del>GiggleLand is a work in progress.</del>

GiggleLand is finished.
