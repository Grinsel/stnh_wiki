# Successful Robotic Uprising

- **Type:** Event
- **ID:** `preftl.1110`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1110](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Successful Robotic Uprising (text key `preftl.1110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM.capital_scope`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

After waging a global war against machines of their own creation, the alien civilization on \[From.Capital.GetName\] has been defeated. The \[From.Capital.GetPlanetMoon\] is now controlled by the \[event_target:current_uprising.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"engineering_insights"*
- **Set Predictive Observation Insight:**
  - +20 VALUE

## Options (4)

1. Perhaps we shouldn't research further into AI...
2. Another soulless threat to contend with.
3. There was never any doubt.
4. Tragedy! Another proof that organics cannot be left unsupervised.

## Option 1 of 4: Perhaps we shouldn't research further into AI...

Button text key: `preftl.1110.a`

### Shows if

The option is only shown if:

- Is not Spiritualist
- Is not a Machine Empire

## Option 2 of 4: Another soulless threat to contend with.

Button text key: `preftl.1110.b.spiritualist`

### Shows if

The option is only shown if:

- Is Spiritualist

### Effects

- **Add Observation Insight Effect:**
  - +20 VALUE
  - OUTPOST: From.Capital Scope.Observation Outpost

## Option 3 of 4: There was never any doubt.

Button text key: `preftl.1110.b.machine`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**
- **Not:** Has valid civic: **Rogue Servitor**

### Effects

- **Add Observation Insight Effect:**
  - +20 VALUE
  - OUTPOST: From.Capital Scope.Observation Outpost

## Option 4 of 4: Tragedy! Another proof that organics cannot be left unsupervised.

Button text key: `preftl.1110.b.machine.servitor`

### Shows if

The option is only shown if:

- Has valid civic: **Rogue Servitor**

### Effects

- **Add Observation Insight Effect:**
  - +20 VALUE
  - OUTPOST: From.Capital Scope.Observation Outpost

## Triggered By (1)

Events that fire this event:

- [`preftl.1025`](https://www.stnewhorizons.org/ai/events/preftl.1025.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.1025`](https://www.stnewhorizons.org/ai/events/preftl.1025.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.1025`](https://www.stnewhorizons.org/ai/events/preftl.1025.md)
- depth 1: [Successful Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1110.md) (`preftl.1110`) <- **this event**
- depth 1: [\[event_target:current_uprising.GetName\]](https://www.stnewhorizons.org/ai/events/preftl.1115.md) (`preftl.1115`)

## Flags set by this event

`engineering_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
