# Trill Symbiosis Commission

- **Type:** Event
- **ID:** `STH_federation_flavour.114`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.114](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Trill Symbiosis Commission (text key `STH_federation_flavour.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Greetings \[Root.GetRulerName\], I am representing the Trill Symbiosis Commission, for a long time we Trill have kept the nature of our symbiotic nature existence, but with our joining the Federation, we feel the need to declare the secrets of the Trill.

We require your support to ensure the continued existence of our way of life and our very nature.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **From:**
  - Country flag *"trill_republic"* is set
- **FromFrom:**
  - Situation Progress: more than 100
  - **Not:** Has Situation Flag: Federation Integration Trill

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **From:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: OR Leader Class: Scientist
    - Remember this as target *"accessionStateLeader"*

## Options (2)

1. Support the Commission.
2. Reject the Commission.

## Option 1 of 2: Support the Commission.

Button text key: `STH_federation_flavour.114.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 25

### Effects

- **FromFrom:**
  - Set Situation Flag: Federation Integration Trill
- Set country flag *"trill_symbiosis_commission_allowed"*
- Tiny Fixed Unity Cost: **yes**

### Flags set

`trill_symbiosis_commission_allowed`

## Option 2 of 2: Reject the Commission.

Button text key: `STH_federation_flavour.114.b`

### Effects

- Medium Fixed Unity Reward: **yes**
- **FromFrom:**
  - -900 Add Situation Progress
  - Set Situation Flag: Federation Integration Trill
- Set country flag *"trill_symbiosis_commission_banned"*

### Flags set

`trill_symbiosis_commission_banned`

## Flags set by this event

`trill_symbiosis_commission_allowed`, `trill_symbiosis_commission_banned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
