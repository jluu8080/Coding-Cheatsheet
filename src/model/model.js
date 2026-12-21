import dataEntries from "../data/data.json";

class Entry {
    #id;
    #name;
    #language;
    #code;
    #output;
    #desc;

    constructor(id, name, language, desc, code, output) 
    {
        this.#id = id;
        this.#name = name;

        this.#language = language;
        this.#code = code;
        this.#output = output;

        this.#desc = desc;
    }


    get id()
    {
        return this.#id;
    }

    get name()
    {
        return this.#name;
    }

    get language()
    {
        return this.#language;
    }

    get code()
    {
        return this.#code;
    }

    get output()
    {
        return this.#output;
    }

    get desc()
    {
        return this.#desc;
    }


    set name(name)
    {
        this.#name = name;
    }

    set language(language)
    {
        this.#language = language;
    }

    set code(code)
    {
        this.#code = code;
    }

    set output(output)
    {
        this.#output = output;
    }

    set desc(desc)
    {
        this.#desc = desc;
    }

    TOC_toString()
    {
        return `
        s`;
    }

    // toString()
    // {
    //     return`

    //     `;
    // }
}

export const entriesList = [];

export const loadData = () => 
{
    //Translating data.json into js classes
    for (const entry of dataEntries)
    {
       
       let id = entry.id;
       let name = entry.name;
       let lang = entry.language;
       
       let desc = entry.desc;
       let code = entry.code;
       let output = entry.output;
       
       const e = new Entry(id, name, lang, desc, code, output);entriesList.push(e);

    }
};

