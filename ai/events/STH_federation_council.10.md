# Federation War Council Emergency Session

- **Type:** Event
- **ID:** `STH_federation_council.10`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.10](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation War Council Emergency Session (text key `STH_federation_council.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:council_member.capital_scope`
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

The emergency council session on \[ufp_member_war_concerns.capital_scope.GetName\] was a success thanks in part to the efforts of \[ufp_envoy.GetName\] and \[ufp_ship_leader.GetName\]. The experience of the team was able to convince the politicians that whilst war is never the desired result sometimes a stance must be taken. The Federation council is once again united.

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
- **The leader:**
  - Remember this as target *"ufp_ship_leader"*
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader Class: Envoy
    - Remember this as target *"ufp_envoy"*

## Options (1)

1. Close the council session.

## Option 1 of 1: Close the council session.

Button text key: `STH_federation_council.10.a`

### Effects

- **The owner:**
  - Apply modifier **"UFP War Morale Boost"** for 360 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remove country flag *"fed_council_request_war_bad"*
  - **Remove Opinion Modifier:**
    - Who: Root.Owner
    - Modifier: Unhappy at being dismissed by the UFP Council

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
