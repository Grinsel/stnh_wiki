# The End is the Beginning

- **Type:** Event
- **ID:** `STH_synthetics.102`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.102](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The End is the Beginning (text key `STH_synthetics.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_sirenaCrew` ([image](https://www.stnewhorizons.org/pictures/sirenaCrew.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

With their mission complete \[la_sirena_crew_leader.GetName\] and the crew of La Sirena can return to active duty knowing that they took part in an adventure that could have defined the future of a new species.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"la_sirena_crew_leader"* is set
  - Remember this as target *"la_sirena_crew_leader"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"hughBorg"* is set
  - Exile leader as: hughBorg_exile
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sevenofnine"* is set
  - Exile leader as: seven_exile
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"freecloudBattle_fenris"* is set
  - Delete Fleet: This
- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"raffaelamusiker"* is set
- **Then do:**
  - Trigger event [STH_synthetics.304](https://www.stnewhorizons.org/ai/events/STH_synthetics.304.md) after 2 days
- **If the following is true:**
  - Country flag *"la_sirena_crew_scientist_1"* is set
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:HumanSpecies
    - Name: Bruce Maddox
    - Gender: Male
    - +55 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Doctor
      - Trait: Expertise: Synthetics
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"brucemaddox"*
      - Set leader flag *"brucemaddox"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: Dr Maddox
- **If the following is true:**
  - Country flag *"la_sirena_crew_ashaDahj_alive"* is set
- **Then do:**
  - Assign leader: Target "dahjAsha exiled"
- **If the following is true:**
  - Country flag *"la_sirena_crew_ashaDahj_alive"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Name: Dahj Asha
    - Species: Event Target:Organic Android
    - Gender: Female
    - +3 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Spark of Genius
      - Trait: Doctor
      - Trait: Synaptic Processors
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Change Leader Portrait: CharDahjAsha
      - Set leader flag *"dahjAsha"*
      - Hero Recruit Message: **no**
  - **The newly created leader:**
    - Remember this as target *"leader_dahjasha"*
- **If the following is true:**
  - Country flag *"la_sirena_crew_ashaSoji_alive"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Name: Soji Asha
    - Species: Event Target:Organic Android
    - Gender: Female
    - +3 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Spark of Genius
      - Trait: Heroic Engineer
      - Trait: Synaptic Processors
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Change Leader Portrait: CharSojiAsha
      - Set leader flag *"sojiAsha"*
      - Hero Recruit Message: **no**
  - **The newly created leader:**
    - Remember this as target *"leader_sojiasha"*
- **If the following is true:**
  - Country flag *"fenris_leader_seven"* is set
- **Then do:**
  - Trigger event [STH_hero_leader.33](https://www.stnewhorizons.org/ai/events/STH_hero_leader.33.md) after 1 days
- **If the following is true:**
  - Country flag *"fenris_leader_hugh"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HumanSpecies
    - Name: Hugh
    - Gender: Male
    - +40 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Ex-Borg
      - Trait: Diplomat
      - Trait: Intellectual
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"hughBorg"*
      - Change Leader Portrait: HughBorg
      - Hero Recruit Message: **yes**
  - **The newly created leader:**
    - Remember this as target *"leader_hughBorg"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Every Controlled Fleet:**
  - **Where:**
    - Fleet flag *"freecloudBattle_fenris"* is set
  - Delete Fleet: THIS

## Triggered By (2)

Events that fire this event:

- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`) - via option 1 "We must prevail."
- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.33.md) (`STH_hero_leader.33`) - from the event's own effects (not a specific option)
- [The Star Gazer](https://www.stnewhorizons.org/ai/events/STH_synthetics.304.md) (`STH_synthetics.304`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`) <- **this event**

## Flags set by this event

`brucemaddox`, `dahjAsha`, `fixPortrait`, `hughBorg`, `sojiAsha`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
