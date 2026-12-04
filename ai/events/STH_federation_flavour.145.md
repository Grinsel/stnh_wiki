# Starbase Control

- **Type:** Event
- **ID:** `STH_federation_flavour.145`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.145](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.145)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Starbase Control (text key `STH_federation_flavour.145.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

As part of the transfer of fleet control to Starfleet, our Starbase will be transitioned to Starfleet control, except the Starbase belonging to our Capital. If we wish to control all Starbases it can be agreed here.

## Trigger Conditions

The event can only fire if:

- **From:**
  - **Not:** Country flag *"situation_federation_membership_starbase"* is set
- **FromFrom:**
  - Has Ufp Membership Situation Stage 3: **yes**
  - **None of these:**
    - Has Situation Flag: Situation Federation Membership Event Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Membership Event Cooldown
    - `days = 90`
- **From:**
  - Set country flag *"situation_federation_membership_starbase"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official
  - Remember this as target *"accessionStateLeader"*

## Options (2)

1. Take Control of all Starbases.
2. Leave Capital Starbase.

## Option 1 of 2: Take Control of all Starbases.

Button text key: `STH_federation_flavour.145.a`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 250

### Effects

- Gain Unity -250
- **From:**
  - Set country flag *"situation_federation_membership_starbase_agree"*
- **FromFrom:**
  - Set Situation Locked: **no**

### Flags set

`situation_federation_membership_starbase_agree`

## Option 2 of 2: Leave Capital Starbase.

Button text key: `STH_federation_flavour.145.b`

### Effects

- **FromFrom:**
  - +50 Add Situation Progress

## Flags set by this event

`situation_federation_membership_starbase`, `situation_federation_membership_starbase_agree`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
