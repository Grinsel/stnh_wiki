# Orb of Contemplation

- **Type:** Relic
- **ID:** `r_orb_of_contemplation`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_orb_of_contemplation](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_orb_of_contemplation)

## Description

Collection: Religious Artifacts

Category: Psionic Artifacts

Origin: BajorBajorAlpha Quadrant

Description: The Orb of Contemplation is one of the Orbs sent by the Wormhole Entities (known as the 'Prophets' to the native Bajorans) in the Bajoran System.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_bajoran_orb_of_contemplation`
- **Portrait:** `GFX_relic_bajoran_orb_of_contemplation`
- **File:** `STH_bajoran_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity
- **Produces:**
  - **Trigger:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +10 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - -2% Amenities Usage
  - -2% Housing Usage

## Active Effect (triggered effect when activated)

- ***Behind the scenes:***
  - **If the following is true:**
    - Species class is **Humanoid**
  - **Then do:**
    - **Randomly choose one of:**
      - **60:**
        - Trigger event [STH_bajoran_mechanics.130](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.130.md)
      - **40:**
        - **Modifier:**
          - `add = -10`
          - Set variable *"bajoranPiety"* = \[object Object\]
        - **Modifier:**
          - `add = -10`
          - Set variable *"bajoranPiety"* = \[object Object\]
        - **Modifier:**
          - `add = -10`
          - Set variable *"bajoranPiety"* = \[object Object\]
        - **Modifier:**
          - `add = -10`
          - Set variable *"bajoranPiety"* = \[object Object\]
        - Trigger event [STH_bajoran_mechanics.131](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.131.md)
  - **Otherwise:**
    - Trigger event [STH_relic_hunters.2200](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.2200.md)
- *Examine the Orb*
- *Relic Activation Cooldown: 600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 600 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    if = {
        limit = {
            is_species_class = BAJ
        }
        random_list = {
            60 = {
                country_event = {
                    id = STH_bajoran_mechanics.130
                }
            }
            40 = {
                modifier = {
                    add = -10
                    check_variable = {
                        which = bajoranPiety
                        value > 0
                    }
                }
                modifier = {
                    add = -10
                    check_variable = {
                        which = bajoranPiety
                        value > 25
                    }
                }
                modifier = {
                    add = -10
                    check_variable = {
                        which = bajoranPiety
                        value > 50
                    }
                }
                modifier = {
                    add = -10
                    check_variable = {
                        which = bajoranPiety
                        value > 75
                    }
                }
                country_event = {
                    id = STH_bajoran_mechanics.131
                }
            }
        }
    }
    else = {
        country_event = {
            id = STH_relic_hunters.2200
        }
    }
}
```

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100
- **Blocked** if
  - **None of these:**
    - Species class is **Humanoid**
    - **The species:**
      - Is Telepathic: **yes**
    - **None of the following:**
      - **The species:**
        - Has No Psionic Potential: **yes**

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
