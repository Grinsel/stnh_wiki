# Mass Death

- **Type:** Event
- **ID:** `preftl.2062`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2062](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2062)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Mass Death (text key `preftl.2062.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_disease_outbreak` ([image](https://www.stnewhorizons.org/pictures/disease_outbreak.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

As the plague continues to ravage \[Target.GetName\], the number of dead and dying is staggering.

There is no cure. Further suffering can only be alleviated, not prevented.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Not:** Country flag *"bring_out_your_dead"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"bring_out_your_dead"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

## Flags set by this event

`bring_out_your_dead`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
