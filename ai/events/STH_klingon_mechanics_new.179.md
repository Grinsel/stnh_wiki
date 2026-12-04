# A House Offers Its Strength

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.179`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.179](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.179)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** A House Offers Its Strength (text key `STH_klingon_mechanics_new.179.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

Representatives of the \[From.GetName\] have come before the High Council with a pledge of warriors, stores, and ships ready for imperial service.

Their loyalty is not charity. It is a declaration that their House stands close to the Chancellor, and that their rivals should take notice.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- Is player-controlled
- The source exists
- **The source:**
  - Is Loyal Great House Country: **yes**

## Options (3)

1. Accept their warriors and stores.
2. Honour their loyalty before the Council.
3. Send them to seek glory beyond our borders.

## Option 1 of 3: Accept their warriors and stores.

Button text key: `STH_klingon_mechanics_new.179.a`

**Tooltip:** *Accept the House's contribution. The Empire gains alloys and unity, while the House gains loyalty and a temporary levy bonus.* (key `STH_klingon_mechanics_new.179.a.tooltip`)

### Effects

- Gain Alloys +500, Unity +250
- **The source:**
  - Apply modifier **"House Levy Pledged"** for 1080 days
  - Set variable *"houseDisloyalty"* = -35

## Option 2 of 3: Honour their loyalty before the Council.

Button text key: `STH_klingon_mechanics_new.179.b`

**Tooltip:** *Publicly honour the House. The Empire gains less material support but the House becomes substantially more loyal.* (key `STH_klingon_mechanics_new.179.b.tooltip`)

### Effects

- Gain Alloys +250, Unity +500
- **The source:**
  - Apply modifier **"Honoured by the High Council"** for 1800 days
  - Sth Klingon House Grant Imperial Favour Effect: **yes**
  - Set variable *"houseDisloyalty"* = -75

## Option 3 of 3: Send them to seek glory beyond our borders.

Button text key: `STH_klingon_mechanics_new.179.c`

**Tooltip:** *Direct the House's ambition toward enemies beyond the Empire. The Empire gains influence and alloys, while the House receives a temporary campaign bonus.* (key `STH_klingon_mechanics_new.179.c.tooltip`)

### Effects

- Gain Influence +50, Alloys +300
- **The source:**
  - Apply modifier **"External Campaign"** for 1080 days
  - Set variable *"houseDisloyalty"* = -25

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.178`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.178.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.178`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.178.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.178`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.178.md)
- depth 1: [A House Offers Its Strength](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.179.md) (`STH_klingon_mechanics_new.179`) <- **this event**
- depth 1: [A House Presses Its Claim](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.180.md) (`STH_klingon_mechanics_new.180`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
