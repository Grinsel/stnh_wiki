# Enhanced Immunity

- **Type:** Event
- **ID:** `preftl.2040`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2040](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2040)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Enhanced Immunity (text key `preftl.2040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_vivisection` ([image](https://www.stnewhorizons.org/pictures/vivisection.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The sample we obtained from \[Target.GetName\] has already paid scientific dividends; the mutation that provides immunity against the plague appears capable of warding off most known forms of contagion.

It will take time to apply this research, but the initial results are more than encouraging.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"enhanced_immunity"*
  - Remove country flag *"survival_fittest"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## Flags set by this event

`enhanced_immunity`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
