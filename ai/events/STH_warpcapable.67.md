# Symbiosis - Cure found

- **Type:** Event
- **ID:** `STH_warpcapable.67`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.67](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.67)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Symbiosis - Cure found (text key `STH_warpcapable.67.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_drug_deal` ([image](https://www.stnewhorizons.org/pictures/drug_deal.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

The medical team that we sent to investigate the Ornaran disease has come back with positive results, the lead consultant firmly believes the drug they are desperately seeking has long since cured any traditional illness but has left them with terrible addiction.

The consultant has however managed to identify a substitute for the Felicium drug that with only a short treatment cycle can completely alleviate the side effects of the drug and give the Ornarans a new lease of life.

Doing so will likely change the balance between the Brekkians and the Ornarans.

## Options (1)

1. They deserve this chance.

## Option 1 of 1: They deserve this chance.

Button text key: `STH_warpcapable.67.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"ornaran_society"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards ROOT
  - Force Remove Civic: Drug Addicts
  - **Every Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - **Modify Species:**
      - Species: Event Target:KelpianSpecies
      - Base: Event Target:OrnaranSpecies
      - Lose trait: **Drug Addiction**
      - Gain trait: **Extremely Adaptive**
      - Change Scoped Species: **yes**
- Trigger event [STH_warpcapable.68](https://www.stnewhorizons.org/ai/events/STH_warpcapable.68.md) after 4 days

### Triggers events

- [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.68.md) (`STH_warpcapable.68`)

## Triggers (1)

Events this event fires:

- [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.68.md) (`STH_warpcapable.68`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Symbiosis - Cure found](https://www.stnewhorizons.org/ai/events/STH_warpcapable.67.md) (`STH_warpcapable.67`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Symbiosis - Cure found](https://www.stnewhorizons.org/ai/events/STH_warpcapable.67.md) (`STH_warpcapable.67`) <- **this event**
- depth 1: [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.68.md) (`STH_warpcapable.68`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
