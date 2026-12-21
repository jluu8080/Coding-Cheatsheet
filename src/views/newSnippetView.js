

export default function newSnippetView()
{
    return `
        <section class="newSnippetView">
          <div class="newSnippetView_top">

            <!-- Title Input -->
            <div class="newSnippetView_inputContainer">
              <p>Title:</p>
              <input type="text" name="Title Input" id="titleInput">
            </div>

            <!-- Language Input -->
            <div class="newSnippetView_inputContainer">
              <p>Language:</p>
              
              <select name="Language Dropdown" id="langDropdown">
                <option value="HTML">HTML</option>
                <option value="CSS">CSS</option>
                <option value="SCSS">SASS</option>
                <option value="JS">JS</option>
              </select>
            </div>
          </div>

          <div class="newSnippetView_bottom">
            
            <!-- Code Description Input -->
            <div class="newSnippetView_inputContainer">
              <p>Code Description:</p>

              <textarea name="Code Desc Textarea" id="codeDescTxtArea"></textarea>
            </div>


            <!-- Code Snippet Input -->
            <div class="newSnippetView_inputContainer">
              <p>Code Snippet:</p>

              <textarea name="Code Snippet Text Area" id="codeSnippTxtArea"></textarea>
            </div>

            <!-- Code Output Input -->
            <div class="newSnippetView_inputContainer">
              <p>Code Output:</p>

              <textarea name="Code Output Textarea" id="codeOutTxtArea"></textarea>
            </div>

            <div class="newSnippetView_btnsContainer">
              <button class="newSnippetView_btn saveEntryBtn">Save Entry</button>

              <button class="newSnippetView_btn cancelEntryBtn">Cancel Entry</button>
            </div>
          </div>
        </section>
    `;
}