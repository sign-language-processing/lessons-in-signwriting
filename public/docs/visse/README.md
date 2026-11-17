# VisSE Corpus of Spanish SignWriting

[Project VisSE] (Visualizing SignWriting, in Spanish "Visualizando la
SignoEscritura") aims to develop tools for improving digital access to
Spanish Sign Language information using SignWriting.

One of the project's objectives is building an automatic system for recognizing
SignWriting using deep learning and computer vision. This objective is realized
in two components: [Quevedo], the software component, and this corpus, the data
counterpart.

This corpus is structured as a [Quevedo dataset], versioned with [git] and [DVC].
The data it contains are samples of SignWriting from Spanish Sign Language
(LSE), their annotations, and the associated deep learning data.

The canonical URL for this work is https://doi.org/10.5281/zenodo.6337885

This work is licensed under a [Creative Commons Attribution-ShareAlike 4.0
International License][cc-by-sa].

[![CC BY SA 4.0][cc-by-sa-image]][cc-by-sa]

## Contents

- `config.toml`: Quevedo dataset configuration file.
- `dvc.yaml`: DVC pipeline file.
- `Annotation_Guide.pdf`: PDF file with the annotation guide for the corpus data
    (in english).
- `Guia_Anotacion.pdf`: PDF file with the annotation guide for the corpus data
    (in spanish).
- `logograms`: Fully annotated instances of SignWriting depicting Spanish Sign
    Language transcriptions. Divided into five subsets.
- `networks`: Trained neural networks for the automatic recognition of
    SignWriting (see Sevilla et al. "Automatic Recognition of SignWriting").
- `scripts`: Utility scripts for processing and analyzing the corpus data.

Note: The development `git` history is not included in distribution packages.

## Contributors

- [Antonio F. G. Sevilla](https://github.com/agarsev): design, development and
    annotation.
- [José María Lahoz-Bengoechea](https://ucm.es/lengespyteoliter/cv-lahoz-bengoechea-jose-maria): raw data and design.
- [Alberto Díaz Esteban](https://www.ucm.es/disia/directorio/?id=20069): supervision and annotation.
- David Pascual García: data processing and management.

## Related publications

- Antonio F. G Sevilla, Alberto Díaz Esteban, and José María Lahoz-Bengoechea
    (forthcoming). "Building the VisSE corpus of Spanish SignWriting".
- Antonio F. G Sevilla, Alberto Díaz Esteban, and José María Lahoz-Bengoechea
    (forthcoming). "Automatic SignWriting Recognition".
- Antonio F. G Sevilla, Alberto Díaz Esteban, and José María Lahoz-Bengoechea
    (forthcoming). "Quevedo: Annotation and Processing of Graphical Languages".


[Project VisSE]: https://www.ucm.es/visse
[Quevedo]: https://github.com/agarsev/quevedo
[Quevedo dataset]: https://agarsev.github.io/quevedo/1.0/concepts/#quevedo-datasets
[git]: https://git-scm.com
[DVC]: https://dvc.org
[cc-by-sa]: http://creativecommons.org/licenses/by-sa/4.0/
[cc-by-sa-image]: https://i.creativecommons.org/l/by-sa/4.0/88x31.png
