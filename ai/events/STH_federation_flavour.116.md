# High Profile Leader rejects Federation Integration

- **Type:** Event
- **ID:** `STH_federation_flavour.116`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.116](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** High Profile Leader rejects Federation Integration (text key `STH_federation_flavour.116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Admirals! I am \[accessionStateLeader.GetName\], an admiral in the \[From.GetName\] fleet and we have protected our empire from threats for many years, what assurances can be given that letting outsiders provide our protection will keep us safe?

**Condition** (this text is used if):

- **Target "accessionStateLeader":**
  - Is Stnh Commander: **yes**

## Description variant 2 of 3

Hello, my name is \[accessionStateLeader.GetName\] and I represent the Scientific community within \[From.GetName\], while many are excited to work with you, many of us are concerned that our ongoing work will not be a priority and years of hard work could be lost!

**Condition** (this text is used if):

- **Target "accessionStateLeader":**
  - Leader Class: Scientist

## Description variant 3 of 3

I am calling out the bureaucratic nature of the Federation! How do we prevent our empire from being swallowed up in the behemoth nature that is \[Root.GetName\]... I publicly question whether this is a sensible move for us!

**Condition** (this text is used if):

- **Target "accessionStateLeader":**
  - Leader Class: Official

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **From:**
  - **For any owned leader where:**
    - **Not:** Leader Class: Envoy
- **FromFrom:**
  - **None of these:**
    - Has Situation Flag: Situation Federation Leader Speaks Out 2
    - Has Situation Flag: Situation Federation Membership Event Cooldown
  - Situation Progress: more than 400
  - Has Ufp Membership Situation Stage 1: OR Has Ufp Membership Situation Stage 2: OR Has Ufp Membership Situation Stage 3:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **From:**
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Leader Class: Envoy
    - Remember this as target *"accessionStateLeader"*
- **FromFrom:**
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Membership Event Cooldown
    - `days = 30`
  - Set Situation Locked: **yes**
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Leader Speaks Out 2
    - `years = 4`

## Options (2)

1. Criticise the Leader.
2. Address the Concerns.

## Option 1 of 2: Criticise the Leader.

Button text key: `STH_federation_flavour.116.a`

### Effects

- **FromFrom:**
  - -150 Add Situation Progress
  - Set Situation Locked: **no**

## Option 2 of 2: Address the Concerns.

Button text key: `STH_federation_flavour.116.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- **FromFrom:**
  - +50 Add Situation Progress
  - Set Situation Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
