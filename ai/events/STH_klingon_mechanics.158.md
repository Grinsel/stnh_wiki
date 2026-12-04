# \[From.GetName\] Withdraws Support

- **Type:** Event
- **ID:** `STH_klingon_mechanics.158`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.158](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.158)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** \[From.GetName\] Withdraws Support (text key `STH_klingon_mechanics.158.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

The \[From.GetName\] has expressed dissatisfaction with the direction of the \[Root.Owner.GetName\] for several years now.

After a particularly heated debate in the Great Hall on \[Root.Owner.Capital.GetName\], Epetai \[From.Leader.GetName\] has threatened to declare Qutlh lajQo' and formally withdraw support for the High Council, except in matters of the Empire's defense.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country type is **Great House**
  - **Any Agreement:**
    - Agreement Preset: Great House
  - **Not:** Country flag *"honour_change_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_klingon_mechanics.158 - fired"*

## Options (2)

1. Of course this Council respects the \[From.GetName\]...
2. \[From.Leader.GetName\] dishonours \[From.Leader.GetHerHim\]self.

## Option 1 of 2: Of course this Council respects the \[From.GetName\]...

Button text key: `STH_klingon_mechanics.158.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Influence: Amount: at least 200

### Effects

- **The owner:**
  - Huge Fixed Influence Cost: **yes**
- Apply modifier **"The Council recognizes our Great House and our demands have been met. Happiness: +20%"** for 1080 days
- **The source:**
  - Apply opinion modifier *"opinion_house_successful_negoiation"* towards Target "klingon empire"

## Option 2 of 2: \[From.Leader.GetName\] dishonours \[From.Leader.GetHerHim\]self.

Button text key: `STH_klingon_mechanics.158.b`

### Effects

- **The source:**
  - **Set Subject Of:**
    - Who: Event Target:Klingon Empire
    - Preset: Great House Disloyal
  - Set country flag *"honour_change_cooldown"* (360 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Every Agreement:**
    - **Where:**
      - Agreement Preset: Great House
    - **Set Agreement Preset:**
      - Preset: Great House
      - Apply Terms: **yes**

### Flags set

`honour_change_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2001.md)
- depth 1: [\[From.GetName\] Withdraws Support](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.158.md) (`STH_klingon_mechanics.158`) <- **this event**
- depth 1: [\[From.GetName\] Returns Support](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.159.md) (`STH_klingon_mechanics.159`)

## Flags set by this event

`honour_change_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
