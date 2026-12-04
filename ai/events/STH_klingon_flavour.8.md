# Deeds Worthy of Song

- **Type:** Event
- **ID:** `STH_klingon_flavour.8`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.8](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** Deeds Worthy of Song (text key `STH_klingon_flavour.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_theSwordOfKahless2` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless2.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

Having defeated the \[From.GetName\] bIHnuch in glorious battle, Captain \[officer.GetName\] has earned \[officer.GetHerHim\]self the respect of many in the \[This.GetName\].

Songwrights across \[This.Capital.GetName\] compete for the honour of putting \[officer.GetName\]'s deeds to song.

## Trigger Conditions

The event can only fire if:

- Is Qonos Story Empire: **yes**
- **FROMFROM:**
  - The leader exists
  - **The leader:**
    - Is Stnh Commander: **yes**
- **For any owned leader where:**
  - **Not:** Leader flag *"opera_worthy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - **The leader:**
    - Remember this as target *"officer"*

## Options (2)

1. Commission the opera.
2. Now is not the time for song.

## Option 1 of 2: Commission the opera.

Button text key: `STH_klingon_flavour.8.a`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 99
- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 199

### Effects

- Gain Energy Credits -200, Influence -100
- **Enable special project:**
  - Name: Deeds Worthy of Song
  - Location: Root.Capital Scope
  - Owner: Root
- **Target "officer":**
  - Set leader flag *"opera_worthy"*

### Flags set

`opera_worthy`

## Option 2 of 2: Now is not the time for song.

Button text key: `STH_klingon_flavour.8.b`

## Flags set by this event

`opera_worthy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
