# \[From.GetName\] Returns Support

- **Type:** Event
- **ID:** `STH_klingon_mechanics.159`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.159](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.159)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** \[From.GetName\] Returns Support (text key `STH_klingon_mechanics.159.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Epetai \[From.Leader.GetName\] has expressed a willingness to withdraw \[From.Leader.GetHerHis\] declaration of Qutlh lajQo', and return full support to the High Council.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country type is **Great House**
  - **Any Agreement:**
    - Agreement Preset: Great House Disloyal

## Options (1)

1. Qapla'!

## Option 1 of 1: Qapla'!

Button text key: `STH_klingon_mechanics.159.a`

### Effects

- **The source:**
  - **Set Subject Of:**
    - Who: Event Target:Klingon Empire
    - Preset: Great House
- **The owner:**
  - **Random Subject:**
    - **Where:**
      - Country flag *"houseCountry:@root"* is set
      - Is Great House Country: **yes**
    - **Set Subject Of:**
      - Who: Root.Owner
      - Preset: Great House
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Every Agreement:**
    - **Where:**
      - Agreement Preset: Great House
    - **Set Agreement Preset:**
      - Preset: Great House
      - Apply Terms: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2001.md)
- depth 1: [\[From.GetName\] Withdraws Support](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.158.md) (`STH_klingon_mechanics.158`)
- depth 1: [\[From.GetName\] Returns Support](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.159.md) (`STH_klingon_mechanics.159`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
