# Fuel From Another World

- **Type:** Event
- **ID:** `crisis.4130`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4130](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** Fuel From Another World (text key `crisis.4130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_physics_research` ([image](https://www.stnewhorizons.org/pictures/physics_research.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

There is no longer any doubt that the very act of successfully expanding our empire is infused with the strange energies of the Shroud. Energies that boost and hone both mind and matter in our reality.

If these are effects the Shroud can bestow while still separated from our reality, then imagine what godlike potential the \[Root.Species.GetName\] species could gain if the two dimensions were merged!

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

Analysis complete.

Hypothesis confirmed.

\[Root.GetName\] is being infused with undefined energies as a result of disruptive interactions (designation: 'Crisis') with external intelligences.

Previous studies established that psychic activity in organic intelligences had ripple effects in ID: 'the Shroud,' but evidence now suggests that the energies of the alternate dimension also resonate with \[Root.GetName\].

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Description variant 3 of 3

We grow and multiply, our united mind held in countless \[root.GetIndividualNamePlural\] over all our worlds. With every world we take we can feel the ripples, the strength of the Shroud, filling our myriad bodies.

Even from another dimension we can feel it empowering us; our mind shudders at the thought of ourselves unleashed and unstoppable, if only we could bridge the gap between here and there.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Options (3)

1. We must accomplish this!
2. Exceeding positive prediction.
3. There is a way.

## Option 1 of 3: We must accomplish this!

Button text key: `crisis.4130.a`

### Shows if

The option is only shown if:

- **Not:** Has **Gestalt Consciousness** ethic

## Option 2 of 3: Exceeding positive prediction.

Button text key: `crisis.4130.mach.a`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**

## Option 3 of 3: There is a way.

Button text key: `crisis.4130.hive.a`

### Shows if

The option is only shown if:

- Has authority type **Hive Mind**

## After Effects

Executed after the player has picked an option (whichever it is):

- *We are progressing towards unlocking the next level of our Ambition Progression*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
