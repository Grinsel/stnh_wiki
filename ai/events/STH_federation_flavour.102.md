# \[accessionState.GetName\] Accession Process

- **Type:** Event
- **ID:** `STH_federation_flavour.102`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.102](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** \[accessionState.GetName\] Accession Process (text key `STH_federation_flavour.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\]. Talks to bring the \[accessionState.GetSpeciesName\] people into the \[Root.GetName\] are progressing, but there remains a number of questions around the different... worldviews we hold in certain areas.

We are told that diversity is strength, but how can we reconcile my people's mistrust of aliens and alien cultures with your 'xenophilia'?

I am open to any suggestions you may have.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
- **FromFrom:**
  - Has Ufp Membership Situation Stage 1: **yes**
  - Situation Progress: more than 100
- **From:**
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Country flag *"federationAccessionState"* is set
  - **None of these:**
    - Country flag *"recent_xenophobe_shift"* is set
    - Country flag *"federation_integration_ethic_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **From:**
  - Remember this as target *"accessionState"*
  - **The leader:**
    - Remember this as target *"accessionStateLeader"*

## Options (3)

1. Fund education programmes.
2. Support local initiatives.
3. Diversity is celebrated.

## Option 1 of 3: Fund education programmes.

Button text key: `STH_federation_flavour.102.a`

**Tooltip:** *High chance to shift \[accessionState.GetName\] ethics toward Xenophilia.* (key `STH_federation_flavour.102.a.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "accessionState":**
    - Set country flag *"recent_xenophobe_shift"* (3600 days)
    - **Randomly choose one of:**
      - **10:**
        - Shift Ethic: Xenophile
      - **10:**
        - Shift Ethic: Xenophile
        - Shift Ethic: Fanatic Xenophile
    - **Every Owned Pop Group:**
      - **Randomly choose one of:**
        - **10:**
          - **Pop Group Transfer Ethic:**
            - $CURRENT$: This
            - ETHOS: Fanatic Xenophile
            - +1 PERCENTAGE
        - **15:**
          - **Pop Group Transfer Ethic:**
            - $CURRENT$: This
            - ETHOS: Xenophile
            - +1 PERCENTAGE
        - **75:**
  - **The source's source:**
    - **Randomly choose one of:**
      - **10:**
        - +50 Add Situation Progress
      - **10:**
        - +100 Add Situation Progress
      - **10:**
        - +150 Add Situation Progress

### Flags set

`recent_xenophobe_shift`

## Option 2 of 3: Support local initiatives.

Button text key: `STH_federation_flavour.102.b`

**Tooltip:** *Moderate chance to shift \[accessionState.GetName\] ethics toward Xenophilia.* (key `STH_federation_flavour.102.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Target "accessionState":**
    - Set country flag *"recent_xenophobe_shift"* (1200 days)
    - **Randomly choose one of:**
      - **10:**
        - Shift Ethic: Xenophile
      - **10:**
    - **Every Owned Pop Group:**
      - **Randomly choose one of:**
        - **15:**
          - **Pop Group Transfer Ethic:**
            - $CURRENT$: This
            - ETHOS: Fanatic Xenophile
            - +1 PERCENTAGE
        - **85:**
  - **The source's source:**
    - **Randomly choose one of:**
      - **10:**
        - +75 Add Situation Progress
      - **10:**
        - +100 Add Situation Progress
      - **10:**
        - +200 Add Situation Progress

### Flags set

`recent_xenophobe_shift`

## Option 3 of 3: Diversity is celebrated.

Button text key: `STH_federation_flavour.102.c`

**Tooltip:** *No change to \[accessionState.GetName\] ethics.* (key `STH_federation_flavour.102.c.tooltip`)

### Effects

- ***Behind the scenes:***
  - **From:**
    - Set country flag *"federation_integration_ethic_cooldown"* (900 days)
  - **The source's source:**
    - **Randomly choose one of:**
      - **10:**
        - -50 Add Situation Progress
      - **10:**
        - -100 Add Situation Progress
      - **10:**
        - -150 Add Situation Progress
- Small Fixed Unity Reward: **yes**

### Flags set

`federation_integration_ethic_cooldown`

## Flags set by this event

`federation_integration_ethic_cooldown`, `recent_xenophobe_shift`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
