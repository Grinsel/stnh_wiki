# \[From.GetName\] Membership Process

- **Type:** Event
- **ID:** `STH_federation_flavour.108`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.108](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** \[From.GetName\] Membership Process (text key `STH_federation_flavour.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Greetings, I am \[accessionStateLeader.GetName\] representing \[accessionState.GetName\], as you know we value peace and we have seen our peaceful ways taken advantage of over the years, we are keen for reassurance that Starfleet will be able to protect us without becoming a war mongering society.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **The source's source:**
  - Has Ufp Membership Situation Stage 1: OR Has Ufp Membership Situation Stage 2:
  - Situation Progress: more than 50
- **From:**
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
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
  - Name: Demonstrate Power to Protect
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
