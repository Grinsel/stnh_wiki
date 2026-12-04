# Void Unclouded

- **Type:** Event
- **ID:** `story.405`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.405](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.405)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Void Unclouded (text key `story.405.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_fleet_evil` ([image](https://www.stnewhorizons.org/pictures/fleet_evil.webp))
- **Source file:** `story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The Void Clouds may be among the oldest entities in the universe. They seem to have originated just a scant few billion years after matter as we know it first appeared, the tremendous forces of the young cosmos making something out of nothing. They would have been stars once, but were not.

Explaining their apparent animal intelligence is more difficult, but the answer might lie in the abnormally strong electromagnetic fields that keep them together - another product of their primordial beginnings. It is not inconceivable that, given enough time, the circulation of its strange stardust and gravitic fields aligned in a flexible approximation of neural pathways or computational circuits.

Moreover, the Clouds seem to be receiving impulses from one another, if not outright communicating, lightyears apart. Quantum entanglement is suspected to play a role in this phenomenon.

**Condition** (this text is used if):

- Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

The Void Clouds are stewards of the cosmos. Once \[Root.GetSpeciesAdj\] astronomers knew what to look for, they found traces of the Void Clouds everywhere.

Formed at the dawn of creation, they stood watch as stars were lit and young planets formed. Now they drift, quasi-conscious agglomerations of inanimate matter from the earliest hours of time itself, afloat between dying stars and breaking worlds.

They are a constant reminder that we are but all small parts of something greater.

**Condition** (this text is used if):

- Is Spiritualist

## Description variant 3 of 3

The Void Clouds are, as far as \[Root.GetSpeciesAdj\] researchers can tell, among the oldest entities in the universe. They seem to have originated just a scant few billion years after matter as we know it first appeared, the tremendous forces of the young cosmos making something out of nothing. They would have been stars once, but were not.

Explaining their apparent animal intelligence is more difficult, but the answer might lie in the abnormally strong electromagnetic fields that keep them together - another product of their primordial beginnings. It is not inconceivable that, given enough time, the circulation of its strange stardust and gravitic fields aligned in a flexible approximation of neural pathways.

Moreover, the Clouds seem to be receiving impulses from one another, if not outright communicating, lightyears apart. Quantum entanglement is suspected to play a role in this phenomenon.

**Condition** (this text is used if):

- **None of these:**
  - Has **Spiritualist** ethic
  - Has **Fanatic Spiritualist** ethic
  - Has **Gestalt Consciousness** ethic

## Options (2)

1. They will not stand in our way.
2. Humbling.

## Option 1 of 2: They will not stand in our way.

Button text key: `story.405.b`

### Effects

- Apply modifier **"Cloud Destroyer"** for -1 days

## Option 2 of 2: Humbling.

Button text key: `story.405.a.spiri`

### Effects

- Apply modifier **"Void Loops"** for -1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
