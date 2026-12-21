function tocEntry(entry)
{
    return `
    <div class="entryCard">
        <div class="entryCard_titleContainer">
        <p class="entryCard_title">${entry.name}</p>

        <p class="entryCard_language">${entry.language}</p>
        </div>

        <p class="entryCard_desc">${entry.desc}</p>
    </div>
    `;
}

export default function tocView(entries)
{
    let html =``;

    for (const entry of entries)
    {
        html+= tocEntry(entry);
    }

    return html;
}

