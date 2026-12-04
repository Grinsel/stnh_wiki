# Failed Robotic Uprising

- **Type:** Event
- **ID:** `preftl.1035`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1035](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1035)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Failed Robotic Uprising (text key `preftl.1035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM.capital_scope`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

After waging a global war against machines of their own creation, the alien civilization on \[From.Capital.GetName\] have successfully defended themselves from the robotic uprising.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"engineering_insights"*
- **Set Predictive Observation Insight:**
  - +20 VALUE

## Options (4)

1. Could that happen to us?
2. Now we will see if they learnt from their hubris.
3. We shall monitor their progress.
4. UNFORTUNATE.

## Option 1 of 4: Could that happen to us?

This button text is used if:

- Has researched **Robotic Workers**

Button text: Could that happen to us? (key `preftl.1035.a.robot`)

### Shows if

The option is only shown if:

- Is not Spiritualist
- Is not a Machine Empire

### Effects

- **Add Observation Insight Effect:**
  - +10 VALUE
  - OUTPOST: From.Capital Scope.Observation Outpost

## Option 2 of 4: Now we will see if they learnt from their hubris.

Button text key: `preftl.1035.b.spiritualist`

### Shows if

The option is only shown if:

- Is Spiritualist

### Effects

- **Add Observation Insight Effect:**
  - +20 VALUE
  - OUTPOST: From.Capital Scope.Observation Outpost

## Option 3 of 4: We shall monitor their progress.

Button text key: `preftl.1035.b.machine`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**
- **Not:** Has valid civic: **Determined Exterminator**

### Effects

- **Add Observation Insight Effect:**
  - +20 VALUE
  - OUTPOST: From.Capital Scope.Observation Outpost

## Option 4 of 4: UNFORTUNATE.

Button text key: `preftl.1035.b.machine.terminator`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**
- Has valid civic: **Determined Exterminator**

### Effects

- **Add Observation Insight Effect:**
  - +20 VALUE
  - OUTPOST: From.Capital Scope.Observation Outpost

## Triggered By (1)

Events that fire this event:

- [`preftl.1030`](https://www.stnewhorizons.org/ai/events/preftl.1030.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`preftl.1030`](https://www.stnewhorizons.org/ai/events/preftl.1030.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.1030`](https://www.stnewhorizons.org/ai/events/preftl.1030.md)
- depth 1: [Failed Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1035.md) (`preftl.1035`) <- **this event**

## Flags set by this event

`engineering_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
