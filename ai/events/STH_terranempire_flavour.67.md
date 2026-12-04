# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.67`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.67](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.67)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.67.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terranSpeech` ([image](https://www.stnewhorizons.org/pictures/terranSpeech.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Vast crowds fill every auditorium as subjects of the \[Root.GetName\] gather and await the words of their new \[terranEmperor.GetTitle\].

Roaring applause is heard as \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] takes to the holoscreens located across every world in the \[Root.GetName\], which only gets louder as the \[terranEmperor.GetTitle\] lays out the plan for a strong \[Root.GetName\] that will rule for millennia!

Fever pitch takes hold as \[terranEmperor.GetName\] departs the stage, with many subjects pledging their undying loyalty to the throne.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - Remember this as target *"terranEmperor"*

## Options (1)

1. Ten thousand years of peace begins today.

## Option 1 of 1: Ten thousand years of peace begins today.

Button text key: `STH_terranempire_flavour.67.a`

### Effects

- Apply modifier **"A United People"** for 2 years

## Triggered By (1)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 4 "Orate to the whole \[Root.GetName\]."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.67.md) (`STH_terranempire_flavour.67`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
