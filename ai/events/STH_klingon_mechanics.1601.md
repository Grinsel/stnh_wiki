# The Rite of Succession

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1601`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1601](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1601)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** The Rite of Succession (text key `STH_klingon_mechanics.1601.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

The bellow has been given and the warning has been served to the honored dead in Sto-vo-kor, for beware, a Klingon warrior is about to arrive. \[From.GetName\] has served the Empire until their dying breath and now it is time to select a new High Chancellor to leader the Empire to new glorious battles.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- **FROM:**
  - Is the ruler

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official
  - Remember this as target *"klingon_high_chancellor"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official OR Is Stnh Commander:
    - Leader flag *"leader_klingon_house_antaak"* is set OR Has trait **House of Antaak**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Has Total Skill: more than 5
  - Remember this as target *"antaak_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
    - Leader flag *"leader_klingon_house_konjah"* is set OR Has trait **House of Konjah**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"konjah_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official OR Is Stnh Commander:
    - Leader flag *"leader_klingon_house_ktohmaag"* is set OR Has trait **House of K'toh-maag**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"ktohmaag_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
    - Leader flag *"leader_klingon_house_palkar"* is set OR Has trait **House of Palkar**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has Total Skill: more than 5
  - Remember this as target *"palkar_candidate"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official OR Is Stnh Commander:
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
    - Leader Class: Official OR Is Stnh Commander:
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

## Options (19)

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

## Option 1 of 19: Refresh List.

Button text key: `STH_klingon_mechanics.1600.a`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1600](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md)

### Triggers events

- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)

## Option 2 of 19: Select \[antaak_candidate.GetName\].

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

## Option 3 of 19: Select \[martok_candidate.GetName\].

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

## Option 4 of 19: Select \[gowron_candidate.GetName\].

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

## Option 5 of 19: Select \[duras_candidate.GetName\].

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

## Option 6 of 19: Select \[mogh_candidate.GetName\].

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

## Option 7 of 19: Select \[gorkon_candidate.GetName\].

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

## Option 8 of 19: Select \[kor_candidate.GetName\].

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

## Option 9 of 19: Select \[kang_candidate.GetName\].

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

## Option 10 of 19: Select \[koloth_candidate.GetName\].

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

## Option 11 of 19: Select \[mrek_candidate.GetName\].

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

## Option 12 of 19: Select \[konjah_candidate.GetName\].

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

## Option 13 of 19: Select \[ktohmaag_candidate.GetName\].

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

## Option 14 of 19: Select \[tkuvma_candidate.GetName\].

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

## Option 15 of 19: Select \[mokai_candidate.GetName\].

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

## Option 16 of 19: Select \[palkar_candidate.GetName\].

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

## Option 17 of 19: Select \[noggra_candidate.GetName\].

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
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
      - Is House Noggra: **yes**
    - Add Medium House Loyalty: **yes**
    - Remember this as target *"faction_country_temp"*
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

## Option 18 of 19: Select \[dgor_candidate.GetName\].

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

## Option 19 of 19: Select \[kruge_candidate.GetName\].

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

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Klingon Ruling House: **yes**
- Trigger event [STH_klingon_houses.401](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.401.md) after 2 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (2)

Events this event fires:

- [`STH_klingon_houses.401`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.401.md) - from the event's own effects (not a specific option)
- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`) <- **this event**
- depth 1: [`STH_klingon_houses.401`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.401.md)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1030.md) (`STH_klingon_mechanics.1030`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1504.md) (`STH_klingon_mechanics.1504`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1505.md) (`STH_klingon_mechanics.1505`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1510.md) (`STH_klingon_mechanics.1510`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1031.md) (`STH_klingon_mechanics.1031`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1040.md) (`STH_klingon_mechanics.1040`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1050.md) (`STH_klingon_mechanics.1050`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1051.md) (`STH_klingon_mechanics.1051`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1052.md) (`STH_klingon_mechanics.1052`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1053.md) (`STH_klingon_mechanics.1053`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1054.md) (`STH_klingon_mechanics.1054`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1055.md) (`STH_klingon_mechanics.1055`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1056.md) (`STH_klingon_mechanics.1056`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1057.md) (`STH_klingon_mechanics.1057`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1058.md) (`STH_klingon_mechanics.1058`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1059.md) (`STH_klingon_mechanics.1059`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1060.md) (`STH_klingon_mechanics.1060`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1061.md) (`STH_klingon_mechanics.1061`)
- depth 3: [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`)
- depth 3: [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)
- depth 4: [\[FromFrom.GetName\]'s Commission](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md) (`STH_klingon_mechanics.1022`)
- depth 5: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1032.md) (`STH_klingon_mechanics.1032`)
- depth 6: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1033.md) (`STH_klingon_mechanics.1033`)
- depth 6: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md) (`STH_klingon_mechanics.1034`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1011.md) (`STH_klingon_mechanics.1011`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) (`STH_klingon_mechanics.1012`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1013.md) (`STH_klingon_mechanics.1013`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1041.md) (`STH_klingon_mechanics.1041`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
