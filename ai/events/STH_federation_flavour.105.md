# \[From.GetName\] Membership Process

- **Type:** Event
- **ID:** `STH_federation_flavour.105`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.105](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** \[From.GetName\] Membership Process (text key `STH_federation_flavour.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Greetings, I am \[accessionStateLeader.GetName\] representing \[accessionState.GetName\], as you well know we are a proud society with a strong and proud military, many amongst our admiralty have raised concerns about your ability to protect our planet, with Starfleet being seen as more of a scientific organisation and not fit to protect our interests.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **The source's source:**
  - Has Ufp Membership Situation Stage 1: OR Has Ufp Membership Situation Stage 2:
  - Situation Progress: more than 50
- **From:**
  - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic OR Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic
  - Country flag *"federationAccessionState"* is set
  - **None of these:**
    - Country flag *"federation_integration_demo_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **From:**
  - Remember this as target *"accessionState"*
  - **The leader:**
    - Remember this as target *"accessionStateLeader"*

## Options (2)

1. Agree a Fleet demonstration.
2. Diversity is celebrated.

## Option 1 of 2: Agree a Fleet demonstration.

Button text key: `STH_federation_flavour.105.a`

**Tooltip:** *Agree on a special project to demonstrate Starfleet's abilities, better leaders & squadron commanders have a higher chance of success.* (key `STH_federation_flavour.105.a.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Demonstrate Fleet Power
  - Location: Event Target:AccessionState.Capital Scope
- **FromFrom:**
  - Set Situation Locked: **yes**

## Option 2 of 2: Diversity is celebrated.

Button text key: `STH_federation_flavour.101.c`

### Effects

- **From:**
  - Set country flag *"federation_integration_demo_cooldown"* (900 days)
- **FromFrom:**
  - **Randomly choose one of:**
    - **10:**
      - -50 Add Situation Progress
    - **10:**
      - -100 Add Situation Progress
    - **10:**
      - -150 Add Situation Progress
- Small Fixed Unity Reward: **yes**

### Flags set

`federation_integration_demo_cooldown`

## Flags set by this event

`federation_integration_demo_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
