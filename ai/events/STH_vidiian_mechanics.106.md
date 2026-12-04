# Scientists have arrived...

- **Type:** Event
- **ID:** `STH_vidiian_mechanics.106`
- **Listed in:** [Events > STH_vidiian_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.106](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_mechanics` (faction: vidiian, category: misc, 8 events)
- **Title:** Scientists have arrived... (text key `STH_vidiian_mechanics.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:vidiianOrganHarvesting_organ_storage_pop_planet`
- **Picture:** `GFX_evt_society_research` ([image](https://www.stnewhorizons.org/pictures/society_research.webp))
- **Source file:** `STH_vidiian_mechanics.txt`

## Description

The lead molecular biologist and their team have arrived on \[vidiianOrganHarvesting_organ_storage_pop_planet.GetName\] and have begun gathering promising \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesNamePlural\] for dissection.

## Options (1)

1. Hopefully everything will go well...

## Option 1 of 1: Hopefully everything will go well...

Button text key: `STH_vidiian_mechanics.106.a`

### Effects

- **Randomly choose one of:**
  - **5:**
    - **Modifier:**
      - `factor = 10`
      - **Target "vidiianOrganHarvesting organ storage pop":**
        - **Any one of:**
          - Pop Group Has Trait: Very Strong
          - Pop Group Has Trait: Robust
          - Pop Group Has Trait: Two Stomachs
          - Pop Group Has Trait: Four Hearts
          - Pop Group Has Trait: Apocalypse Survivors
          - Pop Group Has Trait: Strong
          - Pop Group Has Trait: Brak'lul
          - Pop Group Has Trait: Resilient
          - Pop Group Has Trait: Limited Regeneration
          - Pop Group Has Trait: Reptilian
          - Pop Group Has Trait: Psionic Masters
          - Pop Group Has Trait: Trained Warriors
          - Pop Group Has Trait: Skilled Hunters
          - Pop Group Has Trait: Devious
          - Pop Group Has Trait: Telepaths
          - Pop Group Has Trait: Untrustworthy
          - Species class is **Gene-Engineered**
          - Species class is **Non-humanoid**
    - Trigger event [STH_vidiian_mechanics.107](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.107.md) after 31 days (random delay up to 31 days)
  - **90:**
    - **Randomly choose one of:**
      - **99:**
        - Trigger event [STH_vidiian_mechanics.108](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.108.md) after 360 days
      - **1:**
        - **Modifier:**
          - `factor = 2`
          - Set variable *"phageCureAttempts"* = \[object Object\]
        - **Modifier:**
          - `factor = 2`
          - Set variable *"phageCureAttempts"* = \[object Object\]
        - **Modifier:**
          - `factor = 2`
          - Set variable *"phageCureAttempts"* = \[object Object\]
        - **Modifier:**
          - `factor = 2`
          - Set variable *"phageCureAttempts"* = \[object Object\]
        - **Modifier:**
          - `factor = 2`
          - Set variable *"phageCureAttempts"* = \[object Object\]
        - **Modifier:**
          - `factor = 2`
          - Set variable *"phageCureAttempts"* = \[object Object\]
        - **Modifier:**
          - `factor = 2`
          - Set variable *"phageCureAttempts"* = \[object Object\]
        - **Modifier:**
          - `factor = 2`
          - Set variable *"phageCureAttempts"* = \[object Object\]
        - **Modifier:**
          - `factor = 2`
          - Years passed: more than 50
        - **Modifier:**
          - `factor = 2`
          - Years passed: more than 100
        - **Modifier:**
          - `factor = 2`
          - Years passed: more than 150
        - **Modifier:**
          - `factor = 2`
          - Years passed: more than 200
        - **Modifier:**
          - `factor = 5`
          - **Target "vidiianOrganHarvesting organ storage pop":**
            - **Any one of:**
              - Pop Group Has Trait: Extremely Adaptive
              - Pop Group Has Trait: Very Strong
              - Pop Group Has Trait: Venerable
              - Pop Group Has Trait: Robust
              - Pop Group Has Trait: Survivors
              - Pop Group Has Trait: Talos Survivor
              - Pop Group Has Trait: Two Stomachs
              - Pop Group Has Trait: Four Hearts
              - Pop Group Has Trait: Apocalypse Survivors
              - Pop Group Has Trait: Adaptive
              - Pop Group Has Trait: Strong
              - Pop Group Has Trait: Brak'lul
              - Pop Group Has Trait: Enduring
              - Pop Group Has Trait: Resilient
              - Pop Group Has Trait: Bioadaptability
              - Pop Group Has Trait: Limited Regeneration
              - Pop Group Has Trait: Reptilian
              - Pop Group Has Trait: Joined Society
              - Pop Group Has Trait: Heightened Senses
        - **Modifier:**
          - `factor = 5`
          - **Target "vidiianOrganHarvesting organ storage pop":**
            - Species class is **Humanoid**
        - Trigger event [STH_vidiian_mechanics.109](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.109.md) after 360 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
random_list = {
    5 = {
        modifier = {
            factor = 10
            event_target:vidiianOrganHarvesting_organ_storage_pop = {
                OR = {
                    pop_group_has_trait = trait_very_strong
                    pop_group_has_trait = trait_robust
                    pop_group_has_trait = trait_two_stomach
                    pop_group_has_trait = trait_four_hearts
                    pop_group_has_trait = trait_resilient_vaadwaar
                    pop_group_has_trait = trait_strong
                    pop_group_has_trait = trait_brakul
                    pop_group_has_trait = trait_resilient
                    pop_group_has_trait = trait_limited_regeneration
                    pop_group_has_trait = trait_reptilian
                    pop_group_has_trait = trait_psionic_masters
                    pop_group_has_trait = trait_consummate_warriors
                    pop_group_has_trait = trait_skilled_hunters
                    pop_group_has_trait = trait_cunning
                    pop_group_has_trait = trait_telepathy
                    pop_group_has_trait = trait_untrustworthy
                    is_species_class = JEM
                    is_species_class = UND
                }
            }
        }
        country_event = {
            id = STH_vidiian_mechanics.107
            days = 31
            random = 31
        }
    }
    90 = {
        random_list = {
            99 = {
                country_event = {
                    id = STH_vidiian_mechanics.108
                    days = 360
                }
            }
            1 = {
                modifier = {
                    factor = 2
                    check_variable = {
                        which = phageCureAttempts
                        value > 0
                    }
                }
                modifier = {
                    factor = 2
                    check_variable = {
                        which = phageCureAttempts
                        value > 1
                    }
                }
                modifier = {
                    factor = 2
                    check_variable = {
                        which = phageCureAttempts
                        value > 5
                    }
                }
                modifier = {
                    factor = 2
                    check_variable = {
                        which = phageCureAttempts
                        value > 10
                    }
                }
                modifier = {
                    factor = 2
                    check_variable = {
                        which = phageCureAttempts
                        value > 15
                    }
                }
                modifier = {
                    factor = 2
                    check_variable = {
                        which = phageCureAttempts
                        value > 20
                    }
                }
                modifier = {
                    factor = 2
                    check_variable = {
                        which = phageCureAttempts
                        value > 25
                    }
                }
                modifier = {
                    factor = 2
                    check_variable = {
                        which = phageCureAttempts
                        value > 30
                    }
                }
                modifier = {
                    factor = 2
                    years_passed > 50
                }
                modifier = {
                    factor = 2
                    years_passed > 100
                }
                modifier = {
                    factor = 2
                    years_passed > 150
                }
                modifier = {
                    factor = 2
                    years_passed > 200
                }
                modifier = {
                    factor = 5
                    event_target:vidiianOrganHarvesting_organ_storage_pop = {
                        OR = {
                            pop_group_has_trait = trait_extremely_adaptive
                            pop_group_has_trait = trait_very_strong
                            pop_group_has_trait = trait_venerable
                            pop_group_has_trait = trait_robust
                            pop_group_has_trait = trait_survivor
                            pop_group_has_trait = trait_survivor_talos
                            pop_group_has_trait = trait_two_stomach
                            pop_group_has_trait = trait_four_hearts
                            pop_group_has_trait = trait_resilient_vaadwaar
                            pop_group_has_trait = trait_adaptive
                            pop_group_has_trait = trait_strong
                            pop_group_has_trait = trait_brakul
                            pop_group_has_trait = trait_enduring
                            pop_group_has_trait = trait_resilient
                            pop_group_has_trait = trait_bioadaptability
                            pop_group_has_trait = trait_limited_regeneration
                            pop_group_has_trait = trait_reptilian
                            pop_group_has_trait = trait_symbiont
                            pop_group_has_trait = trait_heightened_senses
                        }
                    }
                }
                modifier = {
                    factor = 5
                    event_target:vidiianOrganHarvesting_organ_storage_pop = {
                        is_species_class = KDF
                    }
                }
                country_event = {
                    id = STH_vidiian_mechanics.109
                    days = 360
                }
            }
        }
    }
}
```

### Triggers events

- [The test subjects have escaped!](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.107.md) (`STH_vidiian_mechanics.107`)
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.108.md) (`STH_vidiian_mechanics.108`)
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.109.md) (`STH_vidiian_mechanics.109`)

## Triggered By (1)

Events that fire this event:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.105.md) (`STH_vidiian_mechanics.105`) - via option 1 "No price is too high to cure the Phage."

## Triggers (3)

Events this event fires:

- [The test subjects have escaped!](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.107.md) (`STH_vidiian_mechanics.107`) - from option 1
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.108.md) (`STH_vidiian_mechanics.108`) - from option 1
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.109.md) (`STH_vidiian_mechanics.109`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 16.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.91.md) (`STH_caretaker.91`)
- depth 13: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.4.md) (`STH_vidiian_story.4`)
- depth 14: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.5.md) (`STH_vidiian_story.5`)
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.109.md) (`STH_vidiian_mechanics.109`)
- depth 16: [Scientists have arrived...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.106.md) (`STH_vidiian_mechanics.106`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
