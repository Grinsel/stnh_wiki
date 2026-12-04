# Curation Complete

- **Type:** Event
- **ID:** `STH_relic_hunters.110`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.110](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Curation Complete (text key `STH_relic_hunters.110.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_curating_pop_planet`
- **Picture:** `sth_GFX_evt_memorial1` ([image](https://www.stnewhorizons.org/pictures/memorial1.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

We have finished curating the \[STH_relic_hunters_curating_pop.GetSpeciesNamePlural\] on \[STH_relic_hunters_curating_pop_planet.GetName\] for maximum viability. We recovered what relics we could from the extraneous exhibits. Our Curators have decided on this exhibit description based on the species' appearance, culture, and former civilization:

\[STH_relic_hunters_curating_pop.GetSpeciesMuseumDescription\]

## Options (1)

1. For the might of the Empire!

## Option 1 of 1: For the might of the Empire!

Button text key: `STH_relic_hunters.110.a`

### Effects

- **Target "STH relic hunters curating pop planet":**
  - **Every Owned Pop Group:**
    - **Where:**
      - **Not:** Has active modifier **Curated for Maximum Museum Viability**
      - Is Exact Same Species: Event Target:STH Relic Hunters Curating Pop Species
    - **The owner:**
      - **Gain monthly resources (scaled):**
        - Resource: Society Research
        - `value = 3`
      - **Gain monthly resources (scaled):**
        - Resource: Unity
        - `value = 3`
      - Tiny Fixed Artifacts Reward: **yes**
    - Kill Single Pop: **yes**
- **Target "STH relic hunters curating pop":**
  - **If the following is true:**
    - Species class is **Humanoid** OR Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"tellarian_technocracy"* is set OR Country flag *"andorian_empire"* is set
        - Has Relic: colAndor Scrolls
    - **The owner:**
      - **Not:** Has Relic: colAndor Scrolls
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.111](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.111.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"ferengi_alliance"* is set
        - Has Relic: Rules of Acquisition
    - **The owner:**
      - **Not:** Has Relic: Rules of Acquisition
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.112](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.112.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"betazoid_houses"* is set
        - Has Relic: Sacred Chalice of Rixx
    - **The owner:**
      - **Not:** Has Relic: Sacred Chalice of Rixx
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.113](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.113.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"vulcan_high_command"* is set OR Country flag *"confederacy_of_surak"* is set
        - Has Relic: Kir'Shara
    - **The owner:**
      - **Not:** Has Relic: Kir'Shara
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.114](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.114.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"cardassian_union"* is set
        - Has Relic: The Never Ending Sacrifice OR Has Relic: Enigma Tales OR Has Relic: Meditations on a Crimson Shadow
    - **The owner:**
      - **None of these:**
        - Has Relic: The Never Ending Sacrifice
        - Has Relic: Enigma Tales
        - Has Relic: Meditations on a Crimson Shadow
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.115](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.115.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"bajoran_republic"* is set
        - **Any one of:**
          - Has Relic: Orb of Contemplation
          - Has Relic: Orb of Memory
          - Has Relic: Orb of Peace
          - Has Relic: Orb of Prophecy
          - Has Relic: Orb of Souls
          - Has Relic: Orb of Time
          - Has Relic: Orb of Unity
          - Has Relic: Orb of Wisdom
    - **The owner:**
      - **None of these:**
        - Has Relic: Orb of Contemplation
        - Has Relic: Orb of Memory
        - Has Relic: Orb of Peace
        - Has Relic: Orb of Prophecy
        - Has Relic: Orb of Souls
        - Has Relic: Orb of Time
        - Has Relic: Orb of Unity
        - Has Relic: Orb of Wisdom
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.116](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.116.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"klingon_empire"* is set
        - **Any one of:**
          - Has Relic: Hand of Kull
          - Has Relic: Torch of G'boj
          - Has Relic: Sabak's Armour
          - Has Relic: Order of the Basai
          - Has Relic: Order of the Bat'leth
          - Has Relic: Yan-Isleth
    - **The owner:**
      - **None of these:**
        - Has Relic: Hand of Kull
        - Has Relic: Torch of G'boj
        - Has Relic: Sabak's Armour
        - Has Relic: Order of the Basai
        - Has Relic: Order of the Bat'leth
        - Has Relic: Yan-Isleth
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.117](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.117.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"klingon_empire"* is set
        - Has Relic: Sword of Kahless
    - **The owner:**
      - **Not:** Has Relic: Sword of Kahless
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.118](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.118.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Is United Or UFP Earth: **yes**
        - Has Relic: Terran Combadge
    - **The owner:**
      - **Not:** Has Relic: Terran Combadge
      - Global flag *"mirror_universe_crisis"* is set
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.119](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.119.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid** OR Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"klingon_empire"* is set OR Country flag *"cardassian_union"* is set
        - Has Relic: Klingon-Cardassian Alliance Symbol
    - **The owner:**
      - **Not:** Has Relic: Klingon-Cardassian Alliance Symbol
      - Global flag *"mirror_universe_crisis"* is set
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.120](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.120.md) after 7 days (random delay up to 3 days)
  - **Otherwise, if:**
    - Species class is **Humanoid**
    - **None of the following:**
      - **For any playable country where:**
        - Country flag *"terran_empire"* is set
        - Has Relic: Terran Sword of State OR Has Relic: Zefram Cochrane's Shotgun
    - **The owner:**
      - **None of these:**
        - Has Relic: Terran Sword of State
        - Has Relic: Zefram Cochrane's Shotgun
      - Sth Mirror Maps: **yes**
  - **Then do:**
    - **The owner:**
      - Trigger event [STH_relic_hunters.121](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.121.md) after 7 days (random delay up to 3 days)

### Triggers events

- [We have recovered the colAndor Scrolls!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.111.md) (`STH_relic_hunters.111`)
- [We have recovered the Rules of Acquisition!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.112.md) (`STH_relic_hunters.112`)
- [We have recovered the Sacred Chalice of Rixx!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.113.md) (`STH_relic_hunters.113`)
- [We have recovered the Kir'Shara!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.114.md) (`STH_relic_hunters.114`)
- [We have recovered several works of Cardassian literature!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.115.md) (`STH_relic_hunters.115`)
- [We have recovered many orbs of a dangerous nature!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.116.md) (`STH_relic_hunters.116`)
- [We have recovered several intriguing weapons and armor!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.117.md) (`STH_relic_hunters.117`)
- [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.118.md) (`STH_relic_hunters.118`)
- [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.119.md) (`STH_relic_hunters.119`)
- [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.120.md) (`STH_relic_hunters.120`)
- [We have recovered an intriguing pair of weapons!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.121.md) (`STH_relic_hunters.121`)

## Triggers (11)

Events this event fires:

- [We have recovered the colAndor Scrolls!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.111.md) (`STH_relic_hunters.111`) - from option 1
- [We have recovered the Rules of Acquisition!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.112.md) (`STH_relic_hunters.112`) - from option 1
- [We have recovered the Sacred Chalice of Rixx!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.113.md) (`STH_relic_hunters.113`) - from option 1
- [We have recovered the Kir'Shara!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.114.md) (`STH_relic_hunters.114`) - from option 1
- [We have recovered several works of Cardassian literature!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.115.md) (`STH_relic_hunters.115`) - from option 1
- [We have recovered many orbs of a dangerous nature!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.116.md) (`STH_relic_hunters.116`) - from option 1
- [We have recovered several intriguing weapons and armor!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.117.md) (`STH_relic_hunters.117`) - from option 1
- [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.118.md) (`STH_relic_hunters.118`) - from option 1
- [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.119.md) (`STH_relic_hunters.119`) - from option 1
- [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.120.md) (`STH_relic_hunters.120`) - from option 1
- [We have recovered an intriguing pair of weapons!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.121.md) (`STH_relic_hunters.121`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Curation Complete](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.110.md) (`STH_relic_hunters.110`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Curation Complete](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.110.md) (`STH_relic_hunters.110`) <- **this event**
- depth 1: [We have recovered the colAndor Scrolls!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.111.md) (`STH_relic_hunters.111`)
- depth 1: [We have recovered the Rules of Acquisition!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.112.md) (`STH_relic_hunters.112`)
- depth 1: [We have recovered the Sacred Chalice of Rixx!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.113.md) (`STH_relic_hunters.113`)
- depth 1: [We have recovered the Kir'Shara!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.114.md) (`STH_relic_hunters.114`)
- depth 1: [We have recovered several works of Cardassian literature!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.115.md) (`STH_relic_hunters.115`)
- depth 1: [We have recovered many orbs of a dangerous nature!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.116.md) (`STH_relic_hunters.116`)
- depth 1: [We have recovered several intriguing weapons and armor!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.117.md) (`STH_relic_hunters.117`)
- depth 1: [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.118.md) (`STH_relic_hunters.118`)
- depth 1: [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.119.md) (`STH_relic_hunters.119`)
- depth 1: [We have recovered an intriguing artifact!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.120.md) (`STH_relic_hunters.120`)
- depth 1: [We have recovered an intriguing pair of weapons!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.121.md) (`STH_relic_hunters.121`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
