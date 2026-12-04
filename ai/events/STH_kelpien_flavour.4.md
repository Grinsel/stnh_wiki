# The Sound of Thunder

- **Type:** Event
- **ID:** `STH_kelpien_flavour.4`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.4](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Sound of Thunder (text key `STH_kelpien_flavour.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We are the Ba'ul High Council, and we know that you watch our affairs, we know you have one of our Kelpiens and we do not forget acts against us. The Kelpiens cannot be allowed to take this planet and we will not let them. Join with us.

**Condition** (this text is used if):

- Country flag *"Kelpien_Leader_Recruited"* is set

## Description variant 2 of 2

We are the Ba'ul High Council, and we know that you watch our affairs, we see your observation station and we are prepared to act if our safety is threatened and the Kelpiens cannot be allowed to take this planet and we will not let them. Join with us and benefit.

**Condition** (this text is used if):

- **Not:** Country flag *"Kelpien_Leader_Recruited"* is set

## Options (5)

1. We have heard much of this conflict already.
2. Tell us why we should side with you?
3. What are you asking of us?
4. What do you need from us?
5. A choice must be made.

## Option 1 of 5: We have heard much of this conflict already.

Button text key: `STH_kelpien_flavour.4.a`

### Shows if

The option is only shown if:

- Country flag *"Kelpien_Leader_Recruited"* is set

### Effects

- **Response text:** The Kelpien lies, they are dangerous and cannot be trusted, return him to us and we will be grateful.
- *Dialog only - no gameplay effects*

## Option 2 of 5: Tell us why we should side with you?

Button text key: `STH_kelpien_flavour.4.b`

### Effects

- **Response text:** To ensure that we would never again be threatened, we forced the Kelpiens into subservience and put in place the belief system called the Great Balance, this is all to prevent any Kelpien from evolving into their post-Vahar'ai predatory form for they would surely destroy us all.
- *Dialog only - no gameplay effects*

## Option 3 of 5: What are you asking of us?

Button text key: `STH_kelpien_flavour.4.c`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- **Response text:** Help us destroy the Kelpiens as we should have done so many years ago, they will threaten all life on this planet and maybe even your own if they are allowed to live. Your federation must value all life, don't we deserve to live?
- *Dialog only - no gameplay effects*

## Option 4 of 5: What do you need from us?

Button text key: `STH_kelpien_flavour.4.d`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- **Response text:** Destroy the Kepliens with us and we will be your allies.
- *Dialog only - no gameplay effects*

## Option 5 of 5: A choice must be made.

Button text key: `STH_kelpien_flavour.4.e`

### Effects

- Trigger event [STH_kelpien_flavour.5](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) after 10 days

### Triggers events

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) (`STH_kelpien_flavour.5`)

## Triggered By (1)

Events that fire this event:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) (`STH_kelpien_flavour.3`) - via option 6 "We should hear from the Ba'ul High Council."

## Triggers (1)

Events this event fires:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) (`STH_kelpien_flavour.5`) - from option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`)
- depth 13: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) (`STH_kelpien_flavour.2`)
- depth 14: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) (`STH_kelpien_flavour.3`)
- depth 15: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.4.md) (`STH_kelpien_flavour.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
