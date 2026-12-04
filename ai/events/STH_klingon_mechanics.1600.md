# The Rite of Succession

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1600`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1600](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** The Rite of Succession (text key `STH_klingon_mechanics.1600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Only the High Council has the power and influence to select a new High Chancellor, the members of the council can decide that the current Chancellor is not acting honourably and revoke his position, but be aware doing so is a grave dishonour to the House stripped of its power and they will not take it lightly.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"klingon_high_chancellor"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_antaak"* is set OR Has trait **House of Antaak**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Has Total Skill: more than 5
  - Remember this as target *"antaak_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_martok"* is set OR Has trait **House of Martok**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"martokLeader"* is set
  - Remember this as target *"martok_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_gowron"* is set OR Has trait **House of Gowron**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"gowronLeader"* is set
  - Remember this as target *"gowron_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_mogh"* is set OR Has trait **House of Mogh**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"moghLeader"* is set
  - Remember this as target *"mogh_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_duras"* is set OR Has trait **House of Duras**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"durasLeader"* is set
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"lursaLeader"* is set
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"betorLeader"* is set
  - Remember this as target *"duras_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_konjah"* is set OR Has trait **House of Konjah**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"konjah_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_ktohmaag"* is set OR Has trait **House of K'toh-maag**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"ktohmaag_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_kor"* is set OR Has trait **House of Kor**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"korLeader"* is set
  - Remember this as target *"kor_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_kang"* is set OR Has trait **House of Kang**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"kangLeader"* is set
  - Remember this as target *"kang_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_koloth"* is set OR Has trait **House of Koloth**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"kolothLeader"* is set
  - Remember this as target *"koloth_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_gorkon"* is set OR Has trait **House of Gorkon**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"gorkonLeader"* is set
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"AzetburLeader"* is set
  - Remember this as target *"gorkon_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_mokai"* is set OR Has trait **House of Mo'Kai**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"lrellLeader"* is set
  - Remember this as target *"mokai_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_mrek"* is set OR Has trait **House of M'rek**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"mrekLeader"* is set
  - Remember this as target *"mrek_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_tkuvma"* is set OR Has trait **House of T'kuvma**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"tkuvmaLeader"* is set
  - Remember this as target *"tkuvma_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_palkar"* is set OR Has trait **House of Palkar**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"palkar_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_kmpec"* is set OR Has trait **House of K'mpec**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"kmpecLeader"* is set
  - Remember this as target *"kmpec_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_dgor"* is set OR Has trait **House of D'Ghor**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"dgor_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_noggra"* is set OR Has trait **House of Noggra**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"noggra_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"leader_klingon_house_kruge"* is set OR Has trait **House of Kruge**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"kruge_candidate"*

## Options (20)

1. Refresh List.
2. Select \[antaak_candidate.GetName\].
3. Select \[martok_candidate.GetName\].
4. Select \[gowron_candidate.GetName\].
5. Select \[duras_candidate.GetName\].
6. Select \[mogh_candidate.GetName\].
7. Select \[gorkon_candidate.GetName\].
8. Select \[kor_candidate.GetName\].
9. Select \[kang_candidate.GetName\].
10. Select \[koloth_candidate.GetName\].
11. Select \[mrek_candidate.GetName\].
12. Select \[konjah_candidate.GetName\].
13. Select \[ktohmaag_candidate.GetName\].
14. Select \[tkuvma_candidate.GetName\].
15. Select \[mokai_candidate.GetName\].
16. Select \[palkar_candidate.GetName\].
17. Select \[noggra_candidate.GetName\].
18. Select \[dgor_candidate.GetName\].
19. Select \[kruge_candidate.GetName\].
20. Back.

## Option 1 of 20: Refresh List.

Button text key: `STH_klingon_mechanics.1600.a`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1600](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md)

### Triggers events

- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)

## Option 2 of 20: Select \[antaak_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.ant`

### Requires

The option can only be picked if:

- Target "antaak candidate" exists

### Shows if

The option is only shown if:

- Target "antaak candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "antaak candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Antaak: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Antaak: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 3 of 20: Select \[martok_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.martok`

### Requires

The option can only be picked if:

- Target "martok candidate" exists

### Shows if

The option is only shown if:

- Target "martok candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "martok candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Martok: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Martok: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 4 of 20: Select \[gowron_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.gow`

### Requires

The option can only be picked if:

- Target "gowron candidate" exists

### Shows if

The option is only shown if:

- Target "gowron candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "gowron candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Gowron: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Gowron: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 5 of 20: Select \[duras_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.duras`

### Requires

The option can only be picked if:

- Target "duras candidate" exists

### Shows if

The option is only shown if:

- Target "duras candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "duras candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Duras: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Gowron: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 6 of 20: Select \[mogh_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.mogh`

### Requires

The option can only be picked if:

- Target "mogh candidate" exists

### Shows if

The option is only shown if:

- Target "mogh candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "mogh candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Mogh: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Mogh: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 7 of 20: Select \[gorkon_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.gork`

### Requires

The option can only be picked if:

- Target "gorkon candidate" exists

### Shows if

The option is only shown if:

- Target "gorkon candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "gorkon candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Gorkon: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Gorkon: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 8 of 20: Select \[kor_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.kor`

### Requires

The option can only be picked if:

- Target "kor candidate" exists

### Shows if

The option is only shown if:

- Target "kor candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "kor candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Kor: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Kor: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 9 of 20: Select \[kang_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.kang`

### Requires

The option can only be picked if:

- Target "kang candidate" exists

### Shows if

The option is only shown if:

- Target "kang candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "kang candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Kang: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Kang: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 10 of 20: Select \[koloth_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.kolo`

### Requires

The option can only be picked if:

- Target "koloth candidate" exists

### Shows if

The option is only shown if:

- Target "koloth candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "koloth candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Koloth: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Koloth: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 11 of 20: Select \[mrek_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.mrek`

### Requires

The option can only be picked if:

- Target "mrek candidate" exists

### Shows if

The option is only shown if:

- Target "mrek candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "mrek candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Mrek: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Mrek: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 12 of 20: Select \[konjah_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.kon`

### Requires

The option can only be picked if:

- Target "konjah candidate" exists

### Shows if

The option is only shown if:

- Target "konjah candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "konjah candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Konjah: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Konjah: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 13 of 20: Select \[ktohmaag_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.kto`

### Requires

The option can only be picked if:

- Target "ktohmaag candidate" exists

### Shows if

The option is only shown if:

- Target "ktohmaag candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "ktohmaag candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Ktohmaag: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Ktohmaag: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 14 of 20: Select \[tkuvma_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.tkuv`

### Requires

The option can only be picked if:

- Target "tkuvma candidate" exists

### Shows if

The option is only shown if:

- Target "tkuvma candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "tkuvma candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Tkuvma: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Tkuvma: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 15 of 20: Select \[mokai_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.mok`

### Requires

The option can only be picked if:

- Target "mokai candidate" exists

### Shows if

The option is only shown if:

- Target "mokai candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "mokai candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Mokai: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Mokai: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 16 of 20: Select \[palkar_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.pal`

### Requires

The option can only be picked if:

- Target "palkar candidate" exists

### Shows if

The option is only shown if:

- Target "palkar candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "palkar candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Palkar: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Palkar: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 17 of 20: Select \[noggra_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.nog`

### Requires

The option can only be picked if:

- Target "noggra candidate" exists

### Shows if

The option is only shown if:

- Target "noggra candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "noggra candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Noggra: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **If the following is true:**
    - Target "faction country temp" exists
  - **Then do:**
    - **Every Subject:**
      - **Where:**
        - Country type is **Great House**
        - Is House Noggra: **no**
      - ***Behind the scenes:***
        - **Randomly choose one of:**
          - **25:**
          - **25:**
            - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
          - **25:**
            - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
          - **25:**
            - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 18 of 20: Select \[dgor_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.dgor`

### Requires

The option can only be picked if:

- Target "dgor candidate" exists

### Shows if

The option is only shown if:

- Target "dgor candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "dgor candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Dgor: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Dgor: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 19 of 20: Select \[kruge_candidate.GetName\].

Button text key: `STH_klingon_mechanics.1600.kruge`

### Requires

The option can only be picked if:

- Target "kruge candidate" exists

### Shows if

The option is only shown if:

- Target "kruge candidate" exists

### Effects

- Custom Gui: STH Yellow Option
- Assign leader: Target "kruge candidate"
- Set country flag *"new_chancellor_set"* (30 days)
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Kruge: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Kruge: **no**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"

### Flags set

`new_chancellor_set`

## Option 20 of 20: Back.

Button text key: `STH_klingon_mechanics.1020.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Country flag *"new_chancellor_set"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_ruling_house"* is set
    - Apply opinion modifier *"opinion_med_house_dishonour"* towards Target "klingon empire"
- Set Klingon Ruling House: **yes**

## Triggered By (3)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - via option 1 "Arrange succession of Chancellorship."
- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`) - via option 1 "Refresh List."
- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`) - via option 1 "Refresh List."

## Triggers (2)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 20
- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`) <- **this event**

## Flags set by this event

`new_chancellor_set`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
