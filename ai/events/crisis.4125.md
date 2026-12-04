# Well of Power

- **Type:** Event
- **ID:** `crisis.4125`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4125](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4125)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** Well of Power (text key `crisis.4125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_shrouded_planet` ([image](https://www.stnewhorizons.org/pictures/shrouded_planet.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

We have finally processed the massive amounts of data drawn from all the tests regarding the supposed dimensional ripple effect.

The results are spectacular! There is definitely a connection - and a powerful one at that. Explicit patterns have been found that prove how actions taken in our reality cause certain fluctuations in the Shroud. These unseen energies can be tamed and eventually directed for all sorts of extraordinary purposes!

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

The substantial amount of data from the tests of potential ripple effects related to ID: 'the Shroud' has been processed and analyzed. The connection between ID: 'Reality' and ID: 'the Shroud' has been verified (error margin: \<0.02%).

Explicit patterns have been established, and the currently held hypothesis suggests that through further study and effort, the energy can eventually be directed and utilized to our benefit.

Priority: High.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Description variant 3 of 3

We have become wiser once again. A single action of ours creates turbulences in the Shroud. Even our least impressive \[root.GetIndividualName\] may impress itself upon the dermis of the Shroud, creating strong ripples within this energy-laden dimension. We must unleash more of its power.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Options (3)

1. Excellent news.
2. Proceed.
3. Beautiful.

## Option 1 of 3: Excellent news.

Button text key: `crisis.4125.a`

### Shows if

The option is only shown if:

- **Not:** Has **Gestalt Consciousness** ethic

## Option 2 of 3: Proceed.

Button text key: `crisis.4125.mach.a`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**

## Option 3 of 3: Beautiful.

Button text key: `crisis.4125.hive.a`

### Shows if

The option is only shown if:

- Has authority type **Hive Mind**

## After Effects

Executed after the player has picked an option (whichever it is):

- *We are progressing towards unlocking the next level of our Ambition Progression*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
