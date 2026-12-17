+++
title = "vxn-3"
date = 2026-12-16
draft = false
type = "products"
range = "vxn"
family = "drums"
spotlight = true
weight = 42
tagline = "Fourteen synthesised drum voices, seven kits from 1980 to 1990, their DACs modelled"
accent = "#a8457f"
blurb = "With gated reverb, tape echo, a bus compressor and a stereo output per voice. Play it from your host, a MIDI controller or its pads."
status = "beta"
formats = ["CLAP", "VST3", "Audio Unit"]
license = "Free"
manual = "/manuals/vxn-3/"
video = "L-mcAWw4HKw"
videoTitle = "VXN-3: drum machine from Vulpus Labs"
version = "0.1.1"
signed = true
source = "https://github.com/Vulpus-Labs/vxn-3"
downloadsNote = """**Free beta.** vxn-3 0.1.1 is a beta release of the CLAP, VST®3 and Audio Unit plugins. The Audio Unit, for macOS, is new and has been tested in REAPER but not yet in Logic Pro or GarageBand. Found a bug? Email [vulpuslabs@gmail.com](mailto:vulpuslabs@gmail.com) and say which OS and DAW you use."""

[install]
clap = "vxn-3.clap"
vst3 = "vxn-3.vst3"
au = "vxn-3.component"

[[downloads]]
platform = "macOS"
format = "CLAP plugin"
arch = "Universal"
url = "https://downloads.vulpuslabs.com/vxn-3/0.1.1/vxn-3-0.1.1-macos.clap.zip"

[[downloads]]
platform = "macOS"
format = "VST3 plugin"
arch = "Universal"
url = "https://downloads.vulpuslabs.com/vxn-3/0.1.1/vxn-3-0.1.1-macos.vst3.zip"

[[downloads]]
platform = "macOS"
format = "Audio Unit"
arch = "Universal"
url = "https://downloads.vulpuslabs.com/vxn-3/0.1.1/vxn-3-0.1.1-macos.component.zip"

[[downloads]]
platform = "Windows"
format = "CLAP plugin"
arch = "x64"
url = "https://downloads.vulpuslabs.com/vxn-3/0.1.1/vxn-3-0.1.1-windows.clap.zip"

[[downloads]]
platform = "Windows"
format = "VST3 plugin"
arch = "x64"
url = "https://downloads.vulpuslabs.com/vxn-3/0.1.1/vxn-3-0.1.1-windows.vst3.zip"

[[downloads]]
platform = "Linux"
format = "CLAP plugin"
arch = "x64"
url = "https://downloads.vulpuslabs.com/vxn-3/0.1.1/vxn-3-0.1.1-linux.clap.zip"

[[downloads]]
platform = "Linux"
format = "VST3 plugin"
arch = "x64"
url = "https://downloads.vulpuslabs.com/vxn-3/0.1.1/vxn-3-0.1.1-linux.vst3.zip"

[[extras]]
label = "SHA-256 checksums"
url = "https://downloads.vulpuslabs.com/vxn-3/0.1.1/SHA256SUMS"
+++

**vxn-3** is a drum machine with fourteen synthesised voices and no
samples. Free beta, [CLAP](https://cleveraudio.org/) and VST®3 for
macOS, Windows and Linux, and an Audio Unit for macOS
([downloads](#downloads)). No sequencer: play
it from your host's piano roll, a MIDI controller or its pads.

## Voices

Kick, snare, rim, clap, three toms, closed and open hats, crash, ride,
cowbell, claves and tambourine. Each has three layers: a synthesised
body, filtered noise, and a hit from a small PCM ROM that vxn-3
generates when it loads.

## Kits

Seven kits, named by year from 1980 to 1990. 1980 is analogue; the
rest play through a modelled DAC with its own clock, bit depth and
filter. 1982 is 8-bit µ-law at 25 kHz, 1983's cymbals are 6-bit, 1990
is near clean at 44.1 kHz. Set the year for the whole machine, then
change single voices. On the ROM kits, tuning a voice moves its DAC
clock.

**DEGRADE** takes up to 4 bits off and slows the clock by an octave; on
analogue layers it adds pitch drift and hiss. **MODERN** bypasses the
DAC.

## Per voice

Tune, decay, drive, tilt, transient, velocity sensitivity, **VARY**
(hit-to-hit variation) and a character control: sweep on the kick and
toms, Weight·Crack on the snare, snap on the clap. Three choke groups.
The kick and toms can play at pitch from a MIDI channel of their own.
Each voice has its own stereo output, and the effects one more; **TO
MAIN** takes any of them out of the main mix.

## Effects and bus

A gated reverb, non-linear or plate, its hold optionally synced to
tempo. A tape echo with a saturating head and wow. Then a clipper, a
compressor and the master level.

## Presets

Twenty-seven factory kits in five styles: Electro, House, Hip-hop, Pop
and Experimental. **RANDOM** varies one and leaves your note map, mutes
and solos alone. The [manual](/manuals/vxn-3/) covers every control.
