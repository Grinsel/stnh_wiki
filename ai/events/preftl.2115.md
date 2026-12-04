# Biological Calculators

- **Type:** Event
- **ID:** `preftl.2115`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2115](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2115)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Biological Calculators (text key `preftl.2115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_microscopic_life` ([image](https://www.stnewhorizons.org/pictures/microscopic_life.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Through persistent experimentation, the people of \[Target.GetName\] have begun to use the recently discovered nodal consciousness as a rudimentary thinking machine.

Now capable of completing complex mathematical calculations, the inhabitants are making breakthroughs in science and technology at a previously unheard of pace.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Biological Calculators

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Biological Calculators
- **The owner:**
  - Set country flag *"society_insights"*

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
- **Target:**
  - Apply modifier **"Research Boom"** for -1 days

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
