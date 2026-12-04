# Federation War Council Emergency Session

- **Type:** Event
- **ID:** `STH_federation_council.7`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.7](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation War Council Emergency Session (text key `STH_federation_council.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil2` ([image](https://www.stnewhorizons.org/pictures/federationCouncil2.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

The \[ufp_member_war_concerns.GetName\] have rejected our offer further discuss the ongoing war efforts and have formally lodged a complaint at the Federation council, this lack of cohesion within our member worlds will only seek to embolden our enemies efforts to undermine Starfleet's efforts.

## Trigger Conditions

The event can only fire if:

- Is at war
- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remember this as target *"ufp_member_war_concerns"*
- **Pick a random country:**
  - **Where:**
    - Is at war with The root scope -> The owner
  - Remember this as target *"ufp_war_country"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Envoy
  - Remember this as target *"ufp_envoy"*

## Options (1)

1. We cannot let this distract us.

## Option 1 of 1: We cannot let this distract us.

Button text key: `STH_federation_council.7.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remove country flag *"fed_council_request_war_bad"*
  - Apply opinion modifier *"opinion_ufp_war_concerns_2"* towards Target "united federation of planets"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
