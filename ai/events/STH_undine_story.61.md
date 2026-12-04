# The Undine Supremacy

- **Type:** Event
- **ID:** `STH_undine_story.61`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.61](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** The Undine Supremacy (text key `STH_undine_story.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The hives have emerged from their commune and the decisions have been made. We shall look to embrace co-existance with these inferior beings, but if they displease us we can still destroy them with our superior military might.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Ship:**
  - **Where:**
    - Ship size is **Bio-Infester**
  - Delete Ship: THIS

## Options (1)

1. Become the Supremacy.

## Option 1 of 1: Become the Supremacy.

Button text key: `STH_undine_story.61.a`

### Effects

- Remove country flag *"undine_vanguard"*
- Set Country Type: Fail text
- Set country flag *"undine_supremacy"*
- Rename to **"Undine Supremacy"**
- Stnh Refresh Country Classification Caches: **yes**
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: 8472.Dds
  - **Background:**
    - Category: Backgrounds
    - File: Circle Wide.Dds
  - **Colors:**
    - red
    - customcolor1535
    - null
    - null

### Flags set

`undine_supremacy`

## Triggered By (1)

Events that fire this event:

- [Message from the Psi Commune](https://www.stnewhorizons.org/ai/events/STH_undine_story.60.md) (`STH_undine_story.60`) - via option 3 "Abandon the old ways."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- depth 3: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`)
- depth 4: [Message from the Psi Commune](https://www.stnewhorizons.org/ai/events/STH_undine_story.60.md) (`STH_undine_story.60`)
- depth 5: [The Undine Supremacy](https://www.stnewhorizons.org/ai/events/STH_undine_story.61.md) (`STH_undine_story.61`) <- **this event**

## Flags set by this event

`undine_supremacy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
