# High Profile Leader Backs Federation Integration

- **Type:** Event
- **ID:** `STH_federation_flavour.115`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.115](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** High Profile Leader Backs Federation Integration (text key `STH_federation_flavour.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

My name is \[accessionStateLeader.GetName\] and I have been part of the \[From.GetName\] military for many years and I want to publicly back the \[From.GetName\]'s plans to join the \[Root.GetName\] together we will build a stronger alliance and a safer galaxy!

**Condition** (this text is used if):

- **Target "accessionStateLeader":**
  - Is Stnh Commander: **yes**

## Description variant 2 of 3

To my fellow scientists, my name is \[accessionStateLeader.GetName\] and I speak on behalf of many within the scientific community of \[From.GetName\], we welcome the opportunity to unite with the many fine Federation scientists and are excited by the prospect of uniting our Science institutions and research centres. We look forward to the many breakthroughs we will bring forth together.

**Condition** (this text is used if):

- **Target "accessionStateLeader":**
  - Leader Class: Scientist

## Description variant 3 of 3

The government of \[From.GetName\] have been working hard with our friends from the \[Root.GetName\] and I want to publically thank all involved and declare how excited we all are at the prospect of joining this great alliance.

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
    - Has Situation Flag: Situation Federation Leader Speaks Out
    - Has Situation Flag: Situation Federation Membership Event Cooldown
  - Situation Progress: more than 360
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
    - `days = 360`
  - Set Situation Locked: **yes**
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Leader Speaks Out
    - `years = 4`

## Options (2)

1. Publicly thank \[accessionStateLeader.GetName\].
2. Offer \[accessionStateLeader.GetName\] a role in the \[Root.GetName\].

## Option 1 of 2: Publicly thank \[accessionStateLeader.GetName\].

Button text key: `STH_federation_flavour.115.a`

### Effects

- **FromFrom:**
  - +150 Add Situation Progress
  - Set Situation Locked: **no**

## Option 2 of 2: Offer \[accessionStateLeader.GetName\] a role in the \[Root.GetName\].

Button text key: `STH_federation_flavour.115.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- **FromFrom:**
  - +75 Add Situation Progress
  - Set Situation Locked: **no**
- **Target "accessionStateLeader":**
  - Set leader flag *"leader_joining_the_ufp"*
- Medium Fixed Influence Cost: **yes**

### Flags set

`leader_joining_the_ufp`

## Flags set by this event

`leader_joining_the_ufp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
