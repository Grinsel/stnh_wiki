# The Sound of Thunder

- **Type:** Event
- **ID:** `STH_kelpien_flavour.3`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.3](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Sound of Thunder (text key `STH_kelpien_flavour.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings and thank you for taking the time to listen to our plea for help, we, the Kelpien Tribes have spent too long living in a state of perpetual fear under the Watchful eye of the Ba'ul. My people are ritually sacrificed as part of the 'Great Balance', but this appears to be just another ruse by the Ba'ul to enslave and kill our people. We know that one of our brothers, a Kelpien named Saru escaped with you some years ago, so we know that you are aware of our plight. We only ask for a chance to free ourselves.

**Condition** (this text is used if):

- Country flag *"Kelpien_Leader_Recruited"* is set

## Description variant 2 of 2

Greetings and thank you for taking the time to listen to our plea for help, we, the Kelpien Tribes have spent too long living in a state of perpetual fear under the Watchful eye of the Ba'ul. My people are ritually sacrificed as part of the 'Great Balance', but this appears to be just another ruse by the Ba'ul to enslave and kill our people. We hope this message reaches you and that you can sympathise with our plight, all we ask for a chance to free ourselves.

**Condition** (this text is used if):

- **Not:** Country flag *"Kelpien_Leader_Recruited"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Species:**
  - **Where:**
    - Species class is **Humanoid**
  - Remember this as target *"kelpianSpecies"*

## Options (6)

1. Yes, we have met Saru.
2. Please tell us your version of events.
3. What would you have us do?
4. What is it you want, Veruul?
5. What do you want from us?
6. We should hear from the Ba'ul High Council.

## Option 1 of 6: Yes, we have met Saru.

Button text key: `STH_kelpien_flavour.3.a`

### Shows if

The option is only shown if:

- Country flag *"Kelpien_Leader_Recruited"* is set

### Effects

- **Response text:** We hope that he is safe and well with you.
- *Dialog only - no gameplay effects*

## Option 2 of 6: Please tell us your version of events.

Button text key: `STH_kelpien_flavour.3.b`

### Effects

- **Response text:** The Ba'ul have us locked into the Great Balance for the good of the ecosystem, when our time comes we are called forth and ritually killed. This has dominated our way of life for too long now.
- *Dialog only - no gameplay effects*

## Option 3 of 6: What would you have us do?

Button text key: `STH_kelpien_flavour.3.c`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- **Response text:** We know the Ba'ul have far greater weapons than we do, all we wish for is a fair chance to gain our freedom without getting irradicated by the advanced weapons they own. We have obtained some Ba'ul technology, so all we ask for is a level playing field.
- *Dialog only - no gameplay effects*

## Option 4 of 6: What is it you want, Veruul?

Button text key: `STH_kelpien_flavour.3.d`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set

### Effects

- **Response text:** We know the Ba'ul have far greater weapons than we do, all we wish for is a fair chance to gain our freedom without getting irradicated by the advanced weapons they own. We have obtained some Ba'ul technology so we do not require much from your Empire.
- *Dialog only - no gameplay effects*

## Option 5 of 6: What do you want from us?

Button text key: `STH_kelpien_flavour.3.e`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"united_federation_of_planets"* is set

### Effects

- **Response text:** The Ba'ul have greater weaponary than us, and could easily wipe us out on mass, all we wish for is a fair chance to gain our freedom without getting irradicated by the advanced weapons they own. We have obtained some Ba'ul technology, all we need is a chance.
- *Dialog only - no gameplay effects*

## Option 6 of 6: We should hear from the Ba'ul High Council.

Button text key: `STH_kelpien_flavour.3.f`

### Effects

- Trigger event [STH_kelpien_flavour.4](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.4.md) after 3 days

### Triggers events

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.4.md) (`STH_kelpien_flavour.4`)

## Triggered By (1)

Events that fire this event:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) (`STH_kelpien_flavour.2`) - via option 1 "Answer the hail."

## Triggers (1)

Events this event fires:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.4.md) (`STH_kelpien_flavour.4`) - from option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 14: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) (`STH_kelpien_flavour.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
