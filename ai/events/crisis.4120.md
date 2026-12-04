# The Great Prospect

- **Type:** Event
- **ID:** `crisis.4120`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4120](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** The Great Prospect (text key `crisis.4120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_surreal_visions` ([image](https://www.stnewhorizons.org/pictures/surreal_visions.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The investigation into the phenomenon now colloquially known as the Great Prospect has concluded.

It appears that there is some kind of 'hidden layer' to the universe - a mysterious parallel dimension somehow connected to this plane through neurological activity or thought patterns.

The Physics and Society departments have jointly named this dimension the 'Shroud'. The working hypothesis is that the actions and thoughts of \[Root.GetSpeciesNamePlural\] indirectly affect this alternate dimension, and that we have the potential to access its energies.

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

The previously reported energy fluctuations that triggered sensors across the \[Root.GetName\] have been analyzed.

They constitute empirical proof of a parallel dimension.

Our scientific theory subroutines report that, with 96.7% certainty, the alternate dimension consists of almost pure energy.

Cross-referencing the xeno-archives, there are mentions of such a dimension in the records of a lost organic civilization which assigned the anomaly the ID tag: the Shroud.

Fluctuations in the Shroud appear to be connected to the physical and mental duress of organic lifeforms. Recommended action: menace arbitrary organic lifeforms to validate the Reality/Shroud connection hypothesis.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Description variant 3 of 3

We have traced these stray thoughts, following the dreams of other, less united minds, and our purpose-bred \[target.GetIndividualNamePlural\]. The impulses come from beyond the material realm, from a place powered by thought and emotion. This space has been identified as the 'Shroud', and we are certain that - just as it influences us - we in turn can influence it.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Options (3)

1. Magnificent!
2. Confirmed.
3. Fascinating.

## Option 1 of 3: Magnificent!

Button text key: `crisis.4120.a`

### Shows if

The option is only shown if:

- **Not:** Has **Gestalt Consciousness** ethic

## Option 2 of 3: Confirmed.

Button text key: `crisis.4120.mach.a`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**

## Option 3 of 3: Fascinating.

Button text key: `FASCINATING`

### Shows if

The option is only shown if:

- Has authority type **Hive Mind**

## After Effects

Executed after the player has picked an option (whichever it is):

- *We are progressing towards unlocking the next level of our Ambition Progression*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
