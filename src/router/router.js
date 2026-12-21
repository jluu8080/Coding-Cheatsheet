
//Maybe export?
export const copyCodeBtn = () =>
{

}

export const editBtn = () =>
{

}

export const deleteBtn = () =>
{

}

export const saveEntryBtn = () =>
{

}

export const cancelEntryBtn = () =>
{

}

document.querySelector(".homePage").addEventListener("click", e =>
{
    //I might target the additional class for the languages instead?
    //Placeholder
    // if (e.target.closest(".filterBtn"))
    // {

    // }

    if (e.target.closest(".entryCard"))
    {
        const card = e.target.closest(".entryCard");
        const id = Number(card.dataset.id);

        return;
    }

    //Entry View Buttons//
    if (e.target.closest(".copyCodeBtn"))
    {
        copyCodeBtn();
        return;
    }

    if (e.target.closest(".editBtn"))
    {

        editBtn();
        return;
    }

    if (e.target.closest(".deleteBtn"))
    {
        deleteBtn();
        return;
    }

    //New Snippet View Buttons
    if (e.target.closest(".saveEntryBtn"))
    {
        saveEntryBtn();
        return;
    }

    if (e.target.closest(".cancelEntryBtn"))
    {

        cancelEntryBtn();
        return;
    }
})