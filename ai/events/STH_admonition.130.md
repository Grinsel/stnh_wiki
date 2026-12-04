# Major United Federation of Planet Reforms

- **Type:** Event
- **ID:** `STH_admonition.130`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.130](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Major United Federation of Planet Reforms (text key `STH_admonition.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

In the wake of the tragedy that occured on Mars, the United Federation of Planets has spent some time looking into its role within the galactic community, the voices that call for a Federation first policy have grown to an almost deafening number. Member worlds have fiercely debated a radical shift in policy within the Federation and now demand a shift to Starfleet's mission statement.

All that is needed now is the final agreement and the United Federation of Planets will change it's outlook and become more inward facing with a Federation first mentality.

## Options (2)

1. Now is the time for change.
2. We should reconsider.

## Option 1 of 2: Now is the time for change.

Button text key: `STH_admonition.130.a`

**Tooltip:** *The United Federation of Planets changes its ethics to egalitarian, militarist and xenophobic with the civic The strongest survive.* (key `STH_admonition.130.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Apply modifier **"Terra Prime Bonuses"**
  - **Change government:**
    - **Civics:**
      - Civic: The Strongest Survives
      - Civic: Prime Directive
  - Clear Ethos: **yes**
  - Country Add Ethic: Egalitarian
  - Country Add Ethic: Militarist
  - Country Add Ethic: Xenophobe
  - Set country flag *"dark_UFP"*
  - **Change Country Flag:**
    - **Icon:**
      - Category: Trek
      - File: Federation4.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - customcolor1702
      - black
      - null
      - null
  - **Create a new leader:**
    - Class: Random Ruler
    - Species: Event Target:HumanSpecies
    - Name: Kirsten Clancy
    - +3 Skill
    - **Traits:**
      - Trait: Army Veteran
  - **The newly created leader:**
    - Set Gender: Female
    - Remember this as target *"dark_ufp_leader"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:RomulanSpecies
    - Name: Oh
    - +3 Skill
    - **Traits:**
      - Trait: Zhat Vash Operative
  - **The newly created leader:**
    - Set Gender: Female
    - Remember this as target *"dark_ufp_gov"*
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Gender: Male
    - Name: James Leyton
    - +3 Skill
  - **The newly created leader:**
    - Remember this as target *"dark_ufp_admiral"*
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Gender: Male
    - Name: Matthew Dougherty
    - +2 Skill
    - **Effect:**
      - Change Leader Portrait: CharDougherty
      - **Change Leader Birthday:**
        - BIRTHDAY: 2306
  - **The newly created leader:**
    - Remember this as target *"dark_ufp_admiral2"*
  - Assign leader: Target "dark ufp leader"
  - **Every Relation:**
    - Trigger event [STH_admonition.131](https://www.stnewhorizons.org/ai/events/STH_admonition.131.md) after 3 days
  - **Every Relation:**
    - **Set Closed Borders:**
      - Who: THIS
      - Status: **yes**

### Triggers events

- [Major policy shift in the United Federation of Planets](https://www.stnewhorizons.org/ai/events/STH_admonition.131.md) (`STH_admonition.131`)

### Flags set

`dark_UFP`

## Option 2 of 2: We should reconsider.

Button text key: `STH_admonition.130.b`

## Triggered By (1)

Events that fire this event:

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.129.md) (`STH_admonition.129`) - via option 4 "We must reform the UFP to survive."

## Triggers (1)

Events this event fires:

- [Major policy shift in the United Federation of Planets](https://www.stnewhorizons.org/ai/events/STH_admonition.131.md) (`STH_admonition.131`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`)
- depth 5: [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`)
- depth 6: [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`)
- depth 7: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.129.md) (`STH_admonition.129`)
- depth 8: [Major United Federation of Planet Reforms](https://www.stnewhorizons.org/ai/events/STH_admonition.130.md) (`STH_admonition.130`) <- **this event**

## Flags set by this event

`dark_UFP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
