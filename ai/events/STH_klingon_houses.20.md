# STH_klingon_houses.20

- **Type:** Event
- **ID:** `STH_klingon_houses.20`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.20](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Is AI-controlled
- Country flag *"klingon_empire"* is set
- Is independent
- **Any Owned Megastructure:**
  - Is Megastructure Type: The Great Houses of the Klingon Empire
  - **Any one of:**
    - Megastructure flag *"klingon_house_mrek_hq"* is set
    - Megastructure flag *"klingon_house_mogh_hq"* is set
    - Megastructure flag *"klingon_house_duras_hq"* is set
    - Megastructure flag *"klingon_house_antaak_hq"* is set
    - Megastructure flag *"klingon_house_gowron_hq"* is set
    - Megastructure flag *"klingon_house_mokai_hq"* is set
    - Megastructure flag *"klingon_house_martok_hq"* is set
    - Megastructure flag *"klingon_house_konjah_hq"* is set
    - Megastructure flag *"klingon_house_koloth_hq"* is set
    - Megastructure flag *"klingon_house_kor_hq"* is set
    - Megastructure flag *"klingon_house_kang_hq"* is set
    - Megastructure flag *"klingon_house_vrag_hq"* is set
    - Megastructure flag *"klingon_house_ktohmaag_hq"* is set
    - Megastructure flag *"klingon_house_targesh_hq"* is set
    - Megastructure flag *"klingon_house_mowga_hq"* is set
    - Megastructure flag *"klingon_house_kmpec_hq"* is set
    - Megastructure flag *"klingon_house_kruge_hq"* is set
    - Megastructure flag *"klingon_house_palkar_hq"* is set
    - Megastructure flag *"klingon_house_gorkon_hq"* is set
    - Megastructure flag *"klingon_house_noggra_hq"* is set
    - Megastructure flag *"klingon_house_dgor_hq"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_klingon_houses.21](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.21.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Great House HQ in our Possession](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.21.md) (`STH_klingon_houses.21`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.20`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.20.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.20`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.20.md) <- **this event**
- depth 1: [Great House HQ in our Possession](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.21.md) (`STH_klingon_houses.21`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
