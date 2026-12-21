
//Placeholder code here for now, I'll need to able to account for what's clicked. I may just need to passover the data from router when I call this
export default function entryView(entry)
{
    return`
    <section class="entryView">
        <div class="entryView_titleContainer">
        <p class="entryView_title">${entry.name}</p>

        <p class="entryView_language">${entry.language}</p>
        </div>

        <p class="entryView_desc">${entry.language}</p>

        <div class="entryView_codeContainer">

            <div class="entryView_codeTitleContainer">
                <p class="entryView_codeTitle">Code Snippet</p>

                <p class="entryView_codeLanguage">${entry.language}</p>
            </div>

            <div class="entryView_codeContainer">
                <p class="entryView_codeContTitle">CODE</p>

                <p class="entryView_codeContCode">${entry.code}</p>
            </div>

            <div class="entryView_codeOutputContainer">
                <p class="entryView_codeOutTitle">OUTPUT</p>

                <p class="entryView_codeOutOutput">${entry.output}</p>
            </div>
        </div>

        <div class="entryView_btnsContainer">
        <button class="entryView_btn copyCodeBtn">Copy Code</button>

        <button class="entryView_btn editBtn">Edit</button>

        <button class="entryView_btn deleteBtn">Delete</button>
        </div>
    </section>
    `;
}