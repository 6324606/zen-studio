$(function(){

    /* ========== PAGE 1 (Accueil) ========== */

    // Cas 1: Cache le bloc à l'ouverture de la page
    $(".page1").hide();

    $(".bouton").click(function(){
       // $(".page1").show(); // affiche l'élément selectionné au clic
       $(".page1").toggle();
    })


    /* ========== PAGE 3 (Bien-être) ========== */

    // Bloc « Respiration » : cache le texte et l'image à l'ouverture de la page
    $(".respire p").hide();
    $(".respire img").hide();

    // Le clic sur le titre affiche les données cachées
    // Le second clic les cache à nouveau
    $(".respire h2").click(function(){
        $(".respire p").toggle();   // alterne afficher / cacher le texte
        $(".respire img").toggle(); // alterne afficher / cacher l'image
    })



    // Bloc « Sommeil » : cache l'image à l'ouverture de la page
    $(".sommeil img").hide();

    // Au passage de la souris dans le bloc
    $(".sommeil").mouseenter(function(){
        $(".sommeil h2").text("Dormez mieux");   // remplace le texte du titre
        $(".sommeil img").show();                // fait apparaître l'image
        $(".sommeil p").addClass("Survol");      // ajoute le style (texte blanc, fond foncé)
    })

    // Restaure les valeurs de départ quand la souris quitte le bloc
    $(".sommeil").mouseleave(function(){
        $(".sommeil h2").text("Sommeil");        // remet le titre d'origine
        $(".sommeil img").hide();                // cache l'image
        $(".sommeil p").removeClass("Survol");   // supprime le style
    })


    
    // Bloc « Alimentation » : le double clic sur le titre change le contenu
    var doubleClic = 0;

    $(".info h2").dblclick(function(){

        if(doubleClic == 0)
        {
            $(this).text("Alimentation équilibrée");   // change le texte du titre
            $(this).before("<hr>");                    // insère une ligne avant le titre
            $("#imgAlimentation").attr("src", "../images/alimentation2.png"); // change la source de l'image
            doubleClic = 1;
        }
        else
        {
            $(this).text("Alimentation");              // remet le titre d'origine
            $(".info hr").remove();                    // supprime la ligne
            $("#imgAlimentation").attr("src", "../images/alimentation.png");
            doubleClic = 0;
        }
    })



    // Bloc « Vos conseils » : tableau de conseils ajouté dans la liste
    var tableauConseils = ["Marcher 20 minutes par jour", "Boire 1,5 litre d'eau", "S'étirer chaque matin", "Prendre un moment de silence"];
    var premierAffichage = 0;

    $(".afficheListe").click(function(){

        if(premierAffichage == 0)
        {
            for(var i = 0; i < tableauConseils.length; i++)
            {
                $("#listeConseils").append("<li>" + tableauConseils[i] + "</li>"); // append(): ajoute à la fin de la liste
            }
            premierAffichage = 1;
        }
        else
        {
            alert("La liste est déjà affichée!");
        }
    })

    // Le bouton « Ajouter » lit la zone de texte (val()) et ajoute le conseil à la liste
    $(".ajouter").click(function(){

        var conseil = $("#monConseil").val();     // val(): lit le contenu de la zone de texte

        if(conseil == "")
        {
            alert("Veuillez écrire un conseil.");
            $("#monConseil").focus();             // place le curseur dans la zone de texte
        }
        else
        {
            $("#listeConseils").append("<li>" + conseil + "</li>");
            $("#monConseil").val("");             // vide la zone de texte
        }
    })



    // Colonne de droite : cache les liens à l'ouverture de la page
    $(".liens").hide();

    // Le clic sur le bouton affiche / cache les liens avec un effet de glissement
    $(".btnLiens").click(function(){
        $(".liens").slideToggle(1000);
    })



    /* ========== PAGE 4 (Votre Opinion) ========== */

    // Cache le bloc à l'ouverture de la page
    $(".contenuOpinion").hide();

    // Affiche / masque le bloc au clic sur le bouton
    $(".btnOpinion").click(function(){
        $(".contenuOpinion").toggle();
    })

    // Clic sur le bouton « Enregistrer »
    $("#btnEnregistrer").click(function(){

        var nom = $("#nom").val();
        var prenom = $("#prenom").val();
        var age = $("#age").val();
        var genre = $("#genre").val();
        var suggestion1 = $("#suggestion1").val();
        var suggestion2 = $("#suggestion2").val();
        var pays = $("#pays").val();

        // Vérification des champs obligatoires (Nom, Prénom, Pays de résidence)
        if(nom == "")
        {
            alert("Veuillez entrer votre nom.");
            $("#nom").focus();
        }
        else if(prenom == "")
        {
            alert("Veuillez entrer votre prénom.");
            $("#prenom").focus();
        }
        else if(pays == "")
        {
            alert("Veuillez entrer votre pays de résidence.");
            $("#pays").focus();
        }
        else
        {
            // Vérification des 6 pays demandés
            if(pays == "France" || pays == "Belgique" || pays == "Canada" || pays == "Allemagne" || pays == "Argentine" || pays == "Australie")
            {
                var politesse = "";

                if(genre == "F" || genre == "f")
                {
                    politesse = "Merci madame ! " + nom + ", de " + pays;
                }
                else if(genre == "M" || genre == "m")
                {
                    politesse = "Merci monsieur " + nom + " de " + pays;
                }
                else
                {
                    politesse = "Merci ! " + nom + " de " + pays;
                }

                var infoAge = "";

                if(age <= 18)
                {
                    infoAge = " Vous êtes trop jeune";
                }
                else if(age >= 19 && age <= 25)
                {
                    infoAge = " Vous devez revenir après 2 ans";
                }
                else if(age > 25)
                {
                    infoAge = " Pour vos suggestions";
                }

                alert(politesse + infoAge);
            }

            // Si nom et prénom renseignés et âge > 25 : ajoute suggestion1 et suggestion2 dans la liste ordonnée
            if(nom != "" && prenom != "" && age > 25)
            {
                if(suggestion1 != "")
                {
                    $("#listeSuggestions").append("<li class='NouvelleSuggestion'>" + suggestion1 + "</li>");
                }

                if(suggestion2 != "")
                {
                    $("#listeSuggestions").append("<li class='NouvelleSuggestion'>" + suggestion2 + "</li>");
                }
            }
        }
    })

    // Clic sur le bouton « Annuler »
    $("#btnAnnuler").click(function(){
        $("#nom").val("");
        $("#prenom").val("");
        $("#age").val("");
        $("#genre").val("");
        $("#suggestion1").val("");
        $("#suggestion2").val("");
        $("#pays").val("");
        $("#nom").focus();
    })



    /* ========== PAGE 4 (Votre Opinion) ========== */

    // 1. Masquer / afficher le contenu au clic
    $(".contenuOpinion").hide();

    $(".btnOpinion").click(function(){
        $(".contenuOpinion").toggle();
    })


    // 2. Bouton « Annuler » : efface les champs et remet le curseur dans Nom
    $("#btnAnnuler").click(function(){
        $("#nom").val("");
        $("#prenom").val("");
        $("#age").val("");
        $("#genre").val("");
        $("#suggestion1").val("");
        $("#suggestion2").val("");
        $("#pays").val("");
        $("#nom").focus();
    })


    // 3. Bouton « Enregistrer »
    $("#btnEnregistrer").click(function(){

        var nom = $("#nom").val();
        var prenom = $("#prenom").val();
        var age = $("#age").val();
        var genre = $("#genre").val();
        var suggestion1 = $("#suggestion1").val();
        var suggestion2 = $("#suggestion2").val();
        var pays = $("#pays").val();

        if(nom == "")
        {
            alert("Veuillez entrer votre nom.");
            $("#nom").focus();
        }
        else if(prenom == "")
        {
            alert("Veuillez entrer votre prénom.");
            $("#prenom").focus();
        }
        else if(pays == "")
        {
            alert("Veuillez entrer votre pays de résidence.");
            $("#pays").focus();
        }
        else
        {
            // ---> Étape 3B <---
            if(pays == "France" || pays == "Belgique" || pays == "Canada" || pays == "Allemagne" || pays == "Argentine" || pays == "Australie")
            {
                var message = "";

                if(genre == "F" || genre == "f")
                {
                    message = "Merci madame ! " + nom + ", de " + pays;
                }
                else if(genre == "M" || genre == "m")
                {
                    message = "Merci monsieur " + nom + " de " + pays;
                }
                else
                {
                    message = "Merci ! " + nom + " de " + pays;
                }

                if(age <= 18)
                {
                    alert(message + " Vous êtes trop jeune");
                }
                else if(age >= 19 && age <= 25)
                {
                    alert(message + " Vous devez revenir après 2 ans");
                }
                else if(age > 25)
                {
                    alert(message + " Pour vos suggestions");
                }
            }

            // ---> Étape 3C <---
            if(nom != "" && prenom != "" && age > 25)
            {
                if(suggestion1 != "")
                {
                    $("#listeSuggestions").append("<li class='NouvelleSuggestion'>" + suggestion1 + "</li>");
                }

                if(suggestion2 != "")
                {
                    $("#listeSuggestions").append("<li class='NouvelleSuggestion'>" + suggestion2 + "</li>");
                }
            }
        }
    })
}) /* fermeture de la fonction principale*/