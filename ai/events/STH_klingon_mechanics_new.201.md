# STH_klingon_mechanics_new.201

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.201`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.201](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- **FROM:**
  - **Any one of:**
    - Leader flag *"leader_klingon_house_mrek"* is set
    - Leader flag *"leader_klingon_house_duras"* is set
    - Leader flag *"leader_klingon_house_mogh"* is set
    - Leader flag *"leader_klingon_house_martok"* is set
    - Leader flag *"leader_klingon_house_antaak"* is set
    - Leader flag *"leader_klingon_house_mokai"* is set
    - Leader flag *"leader_klingon_house_konjah"* is set
    - Leader flag *"leader_klingon_house_kor"* is set
    - Leader flag *"leader_klingon_house_koloth"* is set
    - Leader flag *"leader_klingon_house_kang"* is set
    - Leader flag *"leader_klingon_house_dgor"* is set
    - Leader flag *"leader_klingon_house_kmpec"* is set
    - Leader flag *"leader_klingon_house_gorkon"* is set
    - Leader flag *"leader_klingon_house_tkuvma"* is set
    - Leader flag *"leader_klingon_house_noggra"* is set
    - Leader flag *"leader_klingon_house_palkar"* is set
    - Leader flag *"leader_klingon_house_targesh"* is set
    - Leader flag *"leader_klingon_house_vrag"* is set
    - Leader flag *"leader_klingon_house_ktohmaag"* is set
    - Leader flag *"leader_klingon_house_kruge"* is set
  - **The species:**
    - Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_ruling_house"* is set
  - Remember this as target *"rulingHouse"*
- **The source:**
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_mrek"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_mrek"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_mogh"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_mogh"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_duras"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_duras"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_mokai"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_mokai"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_kor"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_kor"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_kang"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_kang"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_koloth"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_koloth"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_konjah"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_konjah"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_dgor"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_dgor"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_kmpec"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_kmpec"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_tkuvma"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_tkuvma"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_vrag"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_vrag"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_noggra"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_noggra"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_palkar"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_palkar"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_mowga"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_mowga"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_ktohmaag"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_ktohmaag"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_kruge"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_kruge"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_targesh"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_house_targesh"* is set
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_leader_discharged"* towards Target "rulingHouse"
  - **If the following is true:**
    - Country flag *"klingon_house_targesh"* is set
  - **Then do:**
    - **The source:**
      - Set leader flag *"leader_klingon_house_targesh"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_fired`

## Flags set by this event

`leader_klingon_house_targesh`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
