+++
title = "Curvaceous"
date = 2026-12-03
type = "products"
weight = 50
tagline = "Drawn-waveform synth whose curves wander and morph"
accent = "#6fe0c4"
blurb = "Draw two waveforms point by point, morph between them, and let every point drift on its own slow random walk, so no two notes are quite the same."
status = "beta"
formats = ["CLAP", "VST3", "Browser"]
license = "Free"
webdemo = "/products/curvaceous/web/"
manual = "/manuals/curvaceous/"
version = "0.1.9"
signed = true
downloadsNote = """**Free beta.** Curvaceous 0.1.9 is a beta release of the CLAP and VST®3 plugins. New in 0.1.9: a wider VOICE panel. 0.1.8 added a GLIDE control for portamento and fixed a click at the start of some Solo notes. Sessions saved with earlier versions open unchanged. Found a bug? Email [vulpuslabs@gmail.com](mailto:vulpuslabs@gmail.com) and say which OS and DAW you use."""

[install]
clap = "Curvaceous.clap"
vst3 = "Curvaceous.vst3"

[[downloads]]
platform = "macOS"
format = "CLAP plugin"
arch = "Universal"
url = "https://downloads.vulpuslabs.com/curvaceous/0.1.9/curvaceous-0.1.9-macos.clap.zip"

[[downloads]]
platform = "macOS"
format = "VST3 plugin"
arch = "Universal"
url = "https://downloads.vulpuslabs.com/curvaceous/0.1.9/curvaceous-0.1.9-macos.vst3.zip"

[[downloads]]
platform = "Windows"
format = "CLAP plugin"
arch = "x64"
url = "https://downloads.vulpuslabs.com/curvaceous/0.1.9/curvaceous-0.1.9-windows.clap.zip"

[[downloads]]
platform = "Windows"
format = "VST3 plugin"
arch = "x64"
url = "https://downloads.vulpuslabs.com/curvaceous/0.1.9/curvaceous-0.1.9-windows.vst3.zip"

[[downloads]]
platform = "Linux"
format = "CLAP plugin"
arch = "x64"
url = "https://downloads.vulpuslabs.com/curvaceous/0.1.9/curvaceous-0.1.9-linux.clap.zip"

[[downloads]]
platform = "Linux"
format = "VST3 plugin"
arch = "x64"
url = "https://downloads.vulpuslabs.com/curvaceous/0.1.9/curvaceous-0.1.9-linux.vst3.zip"

[[extras]]
label = "SHA-256 checksums"
url = "https://downloads.vulpuslabs.com/curvaceous/0.1.9/SHA256SUMS"
+++

**Curvaceous** is a synthesizer whose oscillators play a waveform you
draw. Each oscillator has two curves, A and B, a morph between them, and
a slow random walk on every point, so the waveform is always moving a
little and no two notes come out quite alike. It is out in beta, free,
as a [CLAP](https://cleveraudio.org/) and VST®3 plugin for macOS, Windows
and Linux ([downloads](#downloads)), and you can play it now in your
browser: the web build is the same engine and the same faceplate,
compiled to WebAssembly.

It grew out of Curvaceous, our Voltage Modular oscillator, rebuilt as a
polyphonic synth with its own modulation and effects.

## The curve

A curve runs from a start point to an end point through up to six
points between, each with a height and a share of the cycle. Every
segment between two points has a shape: a step, a straight line, a
quarter sine, a quarter cosine or a smoothstep. Drag a point to move
it; click a segment for its next shape. Points can't cross, so whatever
moves them, the curve never jumps.

The curve is not read from a table. Each sample is worked out from the
points themselves, and the corners and steps that would alias are
corrected as they pass, so a step curve stays clean high up the
keyboard.

## A, B and the morph

Every oscillator holds two curves with the same points, A and B, and a
morph between them that moves the points themselves: heights, positions
and shapes, not a crossfade of two sounds. The editor shows the whole
journey: A and B, faint curves at the steps between, each point's path
from one to the other, and the curve you are hearing, glowing, with its
points where the voice is playing them.

The morph has an amount, and a depth from the mod envelope and from
each LFO, so a note can open from A toward B, sway between them, or
both.

## Random walks

Every point's height and position has a random walk of its own in A
and in B, wandering from one target to the next and turning smoothly,
never drifting away from where you drew it. Each walk's size is drawn
as a halo round its point, and dragging the halo's edge sets it. One
rate control sets the pace, and the walks within a patch run at rates
spread over an octave, so they never move in step. The walks belong to
each voice, which is what makes a chord breathe.

## Stacks

A note can play up to eight copies of the curve, each a little
detuned, and each a little further along the morph: the spread fans
the copies out between A and B, so one note holds a family of related
waveforms. Stack pan spreads them across the stereo field. Up to
sixteen notes sound at once, or one in Solo, with legato, and glide
slides each note in from the last.

## Modulation

An amp envelope, a mod envelope and two LFOs, both syncable to the
host's tempo: the first runs per copy, with a delay and fade-in, the
second is shared by every note. Besides the morph, the
pitch has its own depths: vibrato from the first LFO, brought in by the
mod wheel, a pitch envelope, and a slow per-copy drift.

## Effects and presets

Each oscillator has its own octave, tuning, level and pan, and there is
no filter: the curves are the timbre. After the voices come dynamics,
phaser, delay, reverb and a limiter. The factory bank has over thirty
presets: basses, keys, leads, pads and textures. The [manual](/manuals/curvaceous/)
describes every control, with graphs computed by the engine and six worked patches.
