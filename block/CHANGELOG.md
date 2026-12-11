# @platforma-open/milaboratories.graph-maker

## 1.6.0

### Patch Changes

- 761720d: The block can now take params onto existing graph pages: each page's chart, data mapping and settings are set as the params say, while its open tab, zoom, lasso and other view state stay with the page of the same id.
- d60cdbb: Update the block SDK (model, UI, test) to 1.97.

## 1.5.8

### Patch Changes

- 7a14140: Update workflow SDK

## 1.5.7

## 1.5.6

### Patch Changes

- cc4a0b5: Update SDK dependencies

## 1.5.5

### Patch Changes

- 185c99f: update dependencies

## 1.5.4

### Patch Changes

- cf3b131: update sdk dependencies
- 726ae3f: Accept range filters with only one bound, or none, in template params

## 1.5.3

### Patch Changes

- 03096df: update sdk dependencies

## 1.5.2

### Patch Changes

- bee1110: update sdk

## 1.5.1

### Patch Changes

- 6116193: update sdk

## 1.5.0

### Minor Changes

- 374a0a9: Migrate to the block-tools structurer and to BlockModelV3.

  - Adopt the tool-managed layout (oxlint/oxfmt, managed tsconfig/turbo/catalog) and
    complete the SDK upgrade (model/ui-vue 1.83, workflow-tengo 6, tengo-builder 4,
    block-tools 2.15).
  - Upgrade @milaboratories/graph-maker to 1.8.0.
  - Migrate the model from the legacy V1 API to BlockModelV3. The multi-graph page
    list is unified UI-only state carried over by a one-time legacy upgrader; args
    project to an empty object. The graph-maker plugin is intentionally not adopted
    (the multi-graph plugin is not yet available).
  - UI bindings move from app.model.ui to app.model.data; the app uses defineAppV3.
  - Adopt structure v2: the block package becomes a slim facade (block/src/index.ts,
    from-pack-v2 pointer) and the block declares its mandatory kind.
  - Declare the block kind's init-params contract: a project template seeds graph
    pages by id, label, chart type, layer template and data mapping. Source ids
    travel taken apart rather than as canonical strings, so the SDK can repoint the
    references inside column ids at the new project's blocks; init rebuilds them
    canonically. The rest of GraphMakerState is per-view bookkeeping and does not
    travel, and neither does per-view bookkeeping — the open tab, the zoom, the lasso,
    or `usedDefaultOptions`, which would stop the new project's defaults being applied.
    The reader's chart settings (axes, layers, statistics) travel whole rather
    than as a difference from the chart type's defaults: those defaults come from a
    graph-maker module a block model cannot bundle, so a seeded page keeps the defaults
    of the day it was exported. Colour mappings travel as a list keyed by the source
    taken apart, not by the id string graph-maker keys them with, so the column or axis
    each colour was chosen for is repointed at the new project rather than naming a block
    that is not there.

## 1.4.99

### Patch Changes

- 67b6551: update graph-maker version
- Updated dependencies [67b6551]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.94

## 1.4.98

### Patch Changes

- 2f09d7c: fix prepublish script

## 1.4.97

### Patch Changes

- 9943b3a: update graph-maker version
- Updated dependencies [9943b3a]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.93

## 1.4.96

### Patch Changes

- Updated dependencies [e5ba24d]
  - @platforma-open/milaboratories.graph-maker.model@1.2.19
  - @platforma-open/milaboratories.graph-maker.ui@0.3.92
  - @platforma-open/milaboratories.graph-maker.workflow@1.2.4

## 1.4.95

### Patch Changes

- Updated dependencies [2b241dd]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.91

## 1.4.94

### Patch Changes

- d9a8a8c: Update sdk version
- Updated dependencies [d9a8a8c]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.90

## 1.4.93

### Patch Changes

- Updated dependencies [384253e]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.89

## 1.4.92

### Patch Changes

- Updated dependencies [4266e6b]
  - @platforma-open/milaboratories.graph-maker.model@1.2.18
  - @platforma-open/milaboratories.graph-maker.ui@0.3.88

## 1.4.91

### Patch Changes

- Updated dependencies [c3ed68f]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.87

## 1.4.90

### Patch Changes

- Updated dependencies [79d0df7]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.86

## 1.4.89

### Patch Changes

- Updated dependencies [5b5c967]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.85

## 1.4.88

### Patch Changes

- Updated dependencies [aa074e0]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.84

## 1.4.87

### Patch Changes

- Updated dependencies [f09945a]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.83

## 1.4.86

### Patch Changes

- Updated dependencies [0733d15]
  - @platforma-open/milaboratories.graph-maker.model@1.2.17
  - @platforma-open/milaboratories.graph-maker.ui@0.3.82

## 1.4.85

### Patch Changes

- Updated dependencies [1f936aa]
  - @platforma-open/milaboratories.graph-maker.model@1.2.16
  - @platforma-open/milaboratories.graph-maker.ui@0.3.81

## 1.4.84

### Patch Changes

- Updated dependencies [1eb61c6]
  - @platforma-open/milaboratories.graph-maker.model@1.2.15
  - @platforma-open/milaboratories.graph-maker.ui@0.3.80

## 1.4.83

### Patch Changes

- Updated dependencies [d68039a]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.79

## 1.4.82

### Patch Changes

- Updated dependencies [970eb94]
  - @platforma-open/milaboratories.graph-maker.model@1.2.14
  - @platforma-open/milaboratories.graph-maker.ui@0.3.78

## 1.4.81

### Patch Changes

- Updated dependencies [2faeee0]
  - @platforma-open/milaboratories.graph-maker.model@1.2.13
  - @platforma-open/milaboratories.graph-maker.ui@0.3.77

## 1.4.80

### Patch Changes

- Updated dependencies [e41f896]
  - @platforma-open/milaboratories.graph-maker.model@1.2.12
  - @platforma-open/milaboratories.graph-maker.ui@0.3.76

## 1.4.79

### Patch Changes

- Updated dependencies [29a20b6]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.75

## 1.4.78

### Patch Changes

- Updated dependencies [4116ba2]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.74

## 1.4.77

### Patch Changes

- Updated dependencies [917b5a4]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.73

## 1.4.76

### Patch Changes

- Updated dependencies [ca7eadc]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.72

## 1.4.75

### Patch Changes

- Updated dependencies [0a61b5e]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.71

## 1.4.74

### Patch Changes

- Updated dependencies [9274aa2]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.70

## 1.4.73

### Patch Changes

- Updated dependencies [a5d19cc]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.69

## 1.4.72

### Patch Changes

- Updated dependencies [6350470]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.68

## 1.4.71

### Patch Changes

- Updated dependencies [cf71a37]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.67

## 1.4.70

### Patch Changes

- Updated dependencies [eb350e1]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.66

## 1.4.69

### Patch Changes

- Updated dependencies [166d08c]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.65

## 1.4.68

### Patch Changes

- Updated dependencies [0d2833c]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.64

## 1.4.67

### Patch Changes

- Updated dependencies [6999747]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.63

## 1.4.66

### Patch Changes

- Updated dependencies [c6f0ad0]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.62

## 1.4.65

### Patch Changes

- Updated dependencies [a1cb2f7]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.61

## 1.4.64

### Patch Changes

- 313688f: technical release
- b00944f: technical release
- 0d8ea0e: technical release
- Updated dependencies [313688f]
- Updated dependencies [b00944f]
- Updated dependencies [0d8ea0e]
  - @platforma-open/milaboratories.graph-maker.model@1.2.11
  - @platforma-open/milaboratories.graph-maker.ui@0.3.60
  - @platforma-open/milaboratories.graph-maker.workflow@1.2.3

## 1.4.63

### Patch Changes

- Updated dependencies [e09eff8]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.59

## 1.4.62

### Patch Changes

- Updated dependencies [a45327f]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.58

## 1.4.61

### Patch Changes

- Updated dependencies [9088610]
- Updated dependencies [87d9457]
  - @platforma-open/milaboratories.graph-maker.model@1.2.10
  - @platforma-open/milaboratories.graph-maker.ui@0.3.57

## 1.4.60

### Patch Changes

- d84334d: technical release
- Updated dependencies [d84334d]
  - @platforma-open/milaboratories.graph-maker.model@1.2.9
  - @platforma-open/milaboratories.graph-maker.ui@0.3.56
  - @platforma-open/milaboratories.graph-maker.workflow@1.2.2

## 1.4.59

### Patch Changes

- Updated dependencies [685b1d5]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.55

## 1.4.58

### Patch Changes

- Updated dependencies [eb83bab]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.54

## 1.4.57

### Patch Changes

- Updated dependencies [ea96f22]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.53

## 1.4.56

### Patch Changes

- Updated dependencies [ad36bc7]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.52

## 1.4.55

### Patch Changes

- Updated dependencies [08a4a3a]
- Updated dependencies [8cf0efd]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.51

## 1.4.54

### Patch Changes

- Updated dependencies [7071258]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.50

## 1.4.53

### Patch Changes

- Updated dependencies [0385fb2]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.49

## 1.4.52

### Patch Changes

- Updated dependencies [a30e6b1]
  - @platforma-open/milaboratories.graph-maker.model@1.2.8
  - @platforma-open/milaboratories.graph-maker.ui@0.3.48

## 1.4.51

### Patch Changes

- Updated dependencies [dfa379a]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.47

## 1.4.50

### Patch Changes

- Updated dependencies [c9d3236]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.46

## 1.4.49

### Patch Changes

- Updated dependencies [a4cfd51]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.45

## 1.4.48

### Patch Changes

- Updated dependencies [62f4470]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.44

## 1.4.47

### Patch Changes

- Updated dependencies [68d2759]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.43

## 1.4.46

### Patch Changes

- Updated dependencies [55fab75]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.42

## 1.4.45

### Patch Changes

- 37f45c4: update graph-maker version
- Updated dependencies [37f45c4]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.41

## 1.4.44

### Patch Changes

- Updated dependencies [273bc19]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.40

## 1.4.43

### Patch Changes

- Updated dependencies [6aea13e]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.39

## 1.4.42

### Patch Changes

- Updated dependencies [0f9a852]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.38

## 1.4.41

### Patch Changes

- Updated dependencies [8be42f7]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.37

## 1.4.40

### Patch Changes

- Updated dependencies [e40cc8b]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.36

## 1.4.39

### Patch Changes

- Updated dependencies [45ed65f]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.35

## 1.4.38

### Patch Changes

- Updated dependencies [b1442de]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.34

## 1.4.37

### Patch Changes

- Updated dependencies [696f082]
  - @platforma-open/milaboratories.graph-maker.model@1.2.7
  - @platforma-open/milaboratories.graph-maker.ui@0.3.33

## 1.4.36

### Patch Changes

- Updated dependencies [ff6ed80]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.32

## 1.4.35

### Patch Changes

- Updated dependencies [36e968c]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.31

## 1.4.34

### Patch Changes

- Updated dependencies [0737afd]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.30

## 1.4.33

### Patch Changes

- Updated dependencies [e8010e0]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.29

## 1.4.32

### Patch Changes

- Updated dependencies [519b627]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.28

## 1.4.31

### Patch Changes

- Updated dependencies [bee7ed1]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.27

## 1.4.30

### Patch Changes

- Updated dependencies [7029cd6]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.26

## 1.4.29

### Patch Changes

- Updated dependencies [2c9aff9]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.25

## 1.4.28

### Patch Changes

- Updated dependencies [c1e6aab]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.24

## 1.4.27

### Patch Changes

- Updated dependencies [0e694fb]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.23

## 1.4.26

### Patch Changes

- Updated dependencies [892322d]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.22

## 1.4.25

### Patch Changes

- Updated dependencies [9165782]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.21

## 1.4.24

### Patch Changes

- Updated dependencies [0e19c72]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.20

## 1.4.23

### Patch Changes

- Updated dependencies [43d206d]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.19

## 1.4.22

### Patch Changes

- Updated dependencies [f9de3ba]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.18

## 1.4.21

### Patch Changes

- Updated dependencies [b41cab6]
  - @platforma-open/milaboratories.graph-maker.workflow@1.2.1
  - @platforma-open/milaboratories.graph-maker.ui@0.3.17

## 1.4.20

### Patch Changes

- Updated dependencies [1243508]
  - @platforma-open/milaboratories.graph-maker.model@1.2.6
  - @platforma-open/milaboratories.graph-maker.ui@0.3.16

## 1.4.19

### Patch Changes

- Updated dependencies [885ab92]
  - @platforma-open/milaboratories.graph-maker.model@1.2.5
  - @platforma-open/milaboratories.graph-maker.ui@0.3.15

## 1.4.18

### Patch Changes

- 88580f9: Updated tags and ranking

## 1.4.17

### Patch Changes

- Updated dependencies [b0ecb81]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.14

## 1.4.16

### Patch Changes

- Updated dependencies [9750fde]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.13

## 1.4.15

### Patch Changes

- Updated dependencies [ded97f5]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.12

## 1.4.14

### Patch Changes

- Updated dependencies [8b2ee8e]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.11

## 1.4.13

### Patch Changes

- Updated dependencies [626b44d]
  - @platforma-open/milaboratories.graph-maker.model@1.2.4
  - @platforma-open/milaboratories.graph-maker.ui@0.3.10

## 1.4.12

### Patch Changes

- 796cc5c: description updated

## 1.4.11

### Patch Changes

- Updated dependencies [470e969]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.9

## 1.4.10

### Patch Changes

- Updated dependencies [9c67b2a]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.8

## 1.4.9

### Patch Changes

- Updated dependencies [877dc37]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.7

## 1.4.8

### Patch Changes

- Updated dependencies [7abbfa6]
- Updated dependencies [7abbfa6]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.6

## 1.4.7

### Patch Changes

- Updated dependencies [4bb138d]
  - @platforma-open/milaboratories.graph-maker.model@1.2.3
  - @platforma-open/milaboratories.graph-maker.ui@0.3.5

## 1.4.6

### Patch Changes

- Updated dependencies [21ea27d]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.4

## 1.4.5

### Patch Changes

- 85ba82f: chore: fix changelog

## 1.4.4

### Patch Changes

- Updated dependencies [59abd3d]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.3

## 1.4.3

### Patch Changes

- Updated dependencies [77056ac]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.2

## 1.4.2

### Patch Changes

- 419f284: chore: update marketplace score

## 1.4.1

### Patch Changes

- Updated dependencies [eef8887]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.1

## 1.4.0

### Minor Changes

- 27911fa: chore: bump version

## 1.3.0

### Minor Changes

- 4ffcddf: chore: update ci wf

### Patch Changes

- Updated dependencies [4ffcddf]
  - @platforma-open/milaboratories.graph-maker.ui@0.3.0

## 1.2.18

### Patch Changes

- Updated dependencies [e689add]
- Updated dependencies [6448ec4]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.15

## 1.2.17

### Patch Changes

- Updated dependencies [a9c8e94]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.14

## 1.2.16

### Patch Changes

- Updated dependencies [b753e49]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.13

## 1.2.15

### Patch Changes

- Updated dependencies [24f6b2e]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.12

## 1.2.14

### Patch Changes

- Updated dependencies [db01bb7]
- Updated dependencies [54ba316]
  - @platforma-open/milaboratories.graph-maker.model@1.2.2
  - @platforma-open/milaboratories.graph-maker.ui@0.2.11

## 1.2.13

### Patch Changes

- Updated dependencies [e2a8ae5]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.10

## 1.2.12

### Patch Changes

- Updated dependencies [e2dcfe0]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.9

## 1.2.11

### Patch Changes

- Updated dependencies [21fb9d7]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.8

## 1.2.10

### Patch Changes

- fd983a7: Add marketplaceRanking 9000 (second after Samples and Data 10000)

## 1.2.9

### Patch Changes

- Updated dependencies [92b1daf]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.7

## 1.2.8

### Patch Changes

- Updated dependencies [e9f2c1f]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.6

## 1.2.7

### Patch Changes

- Updated dependencies [43fdf46]
- Updated dependencies [268185c]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.5

## 1.2.6

### Patch Changes

- Updated dependencies [7abd557]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.4

## 1.2.5

### Patch Changes

- Updated dependencies [a1be7d7]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.3

## 1.2.4

### Patch Changes

- Updated dependencies [6503b4f]
  - @platforma-open/milaboratories.graph-maker.model@1.2.1
  - @platforma-open/milaboratories.graph-maker.ui@0.2.2

## 1.2.3

### Patch Changes

- Updated dependencies [6819c7c]
- Updated dependencies [4ec0920]
  - @platforma-open/milaboratories.graph-maker.ui@0.2.1

## 1.2.2

### Patch Changes

- 06dee8f: bump graph-maker

## 1.2.0

### Minor Changes

- 4315b83: rename packages and clean up

### Patch Changes

- Updated dependencies [4315b83]
  - @platforma-open/milaboratories.graph-maker.workflow@1.2.0
  - @platforma-open/milaboratories.graph-maker.model@1.2.0
  - @platforma-open/milaboratories.graph-maker.ui@0.2.0

## 1.1.3

### Patch Changes

- Updated dependencies [c6593cd]
  - @platforma-open/milaboratories.graph-maker.ui@0.1.3

## 1.1.2

### Patch Changes

- 2ac892d: minor layout fixes
- Updated dependencies [2ac892d]
  - @platforma-open/milaboratories.graph-maker.ui@0.1.2

## 1.1.1

### Patch Changes

- Updated dependencies [645c3d1]
- Updated dependencies [2265cc9]
  - @platforma-open/milaboratories.graph-maker.ui@0.1.1
  - @platforma-open/milaboratories.graph-maker.model@1.1.1

## 1.1.0

### Minor Changes

- 6d9b91d: block publication

### Patch Changes

- Updated dependencies [6d9b91d]
  - @platforma-open/milaboratories.graph-maker.model@1.1.0
  - @platforma-open/milaboratories.graph-maker.ui@0.1.0
  - @platforma-open/milaboratories.graph-maker.workflow@1.1.0
