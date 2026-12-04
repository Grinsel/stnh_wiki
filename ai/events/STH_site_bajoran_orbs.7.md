# The Orb of the Emissary

- **Type:** Event
- **ID:** `STH_site_bajoran_orbs.7`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.7](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Orb of the Emissary (text key `STH_site_bajoran_orbs.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `from`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

My Child, let me introduce myself I am \[bajoran_ruler.GetName\] the Kai of the Bajoran people. Word has reached us of your amazing rediscovery of the Orb of the Emissary and joy has spread across Bajor.

As you can imagine we are eager to see the Orb returned to it's rightful place on Bajor, following the sacking of our religious history in the past you can imagine why this is such an emotive issue for us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"orb_owner_country"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Remember this as target *"bajoran_country"*
  - **Create a new leader:**
    - Class: Official
    - Name: Winn Adami
    - Species: Event Target:BajoranSpecies
    - +60 Set Age
    - Gender: Female
    - +4 Skill
    - **Traits:**
      - Trait: Vedek
    - **Effect:**
      - Promote Bajoran Kai: **yes**
      - Change Leader Portrait: Kai Winn
      - Remember this as target *"bajoran_ruler"*

## Options (2)

1. Return the Orb.
2. Keep the Orb.

## Option 1 of 2: Return the Orb.

Button text key: `STH_site_bajoran_orbs.7.a`

### Effects

- Remove Relic: Orb of the Emissary
- Medium Fixed Unity Reward: **yes**
- **Response text:** The Bajoran people thank you my child. Walk with the Prophets.
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Add Relic: Orb of the Emissary
  - Apply opinion modifier *"opinion_allowed_heritage_recovery"* towards Target "orb owner country"
  - **The capital planet:**
    - Apply modifier **"Orb of Prophecy"** for 900 days
    - **If the following is true:**
      - Has active modifier **Bajoran Resistance Cells** OR Has active modifier **Heavily Armed Bajoran Resistance Cells** OR Has active modifier **Jammed Subspace Communications** OR Has active modifier **Militarism is growing on this world, and citizens shun our governance. Governing Attraction: -30%**
    - **Then do:**
      - Remove modifier **"Bajoran Resistance Cells"**
      - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
      - Remove modifier **"Jammed Subspace Communications"**
      - Remove modifier **"Militarism is growing on this world, and citizens shun our governance. Governing Attraction: -30%"**

## Option 2 of 2: Keep the Orb.

Button text key: `STH_site_bajoran_orbs.7.b`

### Effects

- Medium Fixed Unity Cost: **yes**
- **Response text:** May the Prophets curse you for this act!
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Apply opinion modifier *"opinion_outraged"* towards Target "orb owner country"
  - Apply opinion modifier *"opinion_relic_steal_attempt"* towards Target "orb owner country"

## Triggered By (1)

Events that fire this event:

- [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.6.md) (`STH_site_bajoran_orbs.6`) - via option 1 "The Orb has been rediscovered."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.6.md) (`STH_site_bajoran_orbs.6`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.6.md) (`STH_site_bajoran_orbs.6`)
- depth 1: [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.7.md) (`STH_site_bajoran_orbs.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
