# Federation War Council Emergency Session

- **Type:** Event
- **ID:** `STH_federation_council.12`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.12](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation War Council Emergency Session (text key `STH_federation_council.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:council_member.capital_scope`
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Failure to attend the conference set up to discuss the war effort has led to \[ufp_member_war_concerns.GetName\] feeling undervalued and unappreciated as part of the Federation council, they have made it clear that should they continue to be made to feel this way they will strongly consider their place within the United Federation of Planets.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set
  - Is at war

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remember this as target *"ufp_member_war_concerns"*

## Options (1)

1. Close the council session.

## Option 1 of 1: Close the council session.

Button text key: `STH_federation_council.10.a`

### Effects

- **The owner:**
  - Apply modifier **"UFP War Morale Negativity"** for 360 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remove country flag *"fed_council_request_war_bad"*
  - Apply opinion modifier *"opinion_ufp_war_concerns_1"* towards The root scope -> The owner
  - Apply opinion modifier *"opinion_ufp_war_concerns_2"* towards The root scope -> The owner

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
