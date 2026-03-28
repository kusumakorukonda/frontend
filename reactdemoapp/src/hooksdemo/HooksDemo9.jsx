import React, { useState } from 'react'

export default function HooksDemo9()
{
    const [marks, setMarks] = useState('')
    const [error, setError] = useState('')

    const handleChange = (e) =>
    {
        const value = Number(e.target.value)
        setMarks(e.target.value)

        if (value > 100 || value < 0)
        {
            setError("Marks must be between 0 and 100")
        }
        else
        {
            setError("")
        }
    }

    return (
        <div>
            <h3><u>Hooks Demo 9</u></h3>

            Enter Marks <input type="number" onChange={handleChange}/>
            <br/>

            {error && <p style={{color: "red"}}>{error}</p>}

            {!error && marks !== "" && (
                marks >= 90 ?
                <b>Excellent</b> :
                marks >= 80 ?
                <b>Good</b> :
                marks >= 70 ?
                <b>Average</b> :
                marks >= 60 ?
                <b>Below Average</b> :
                <b>Poor</b>
            )}
        </div>
    )
}