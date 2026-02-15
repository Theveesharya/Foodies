import React from 'react'
import { assets } from '../../assets/assets'
import axios from 'axios'
function AddFood() {

    const [image, setImage] = React.useState(false)
    const [data, setData] = React.useState({
        name: "",
        description: "",
        category: "",
        price: ""
    })

    const onChangeHandler = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        if (!image) {
            alert("Please select an image")
            return
        }
        const formData = new FormData()
        formData.append('food', JSON.stringify(data));
        formData.append('file', image);

        try {
            const response = await axios.post('http://localhost:5000/api/food/add', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
            if (response.status === 201) {
                alert("Food added successfully")
                setData({
                    name: "",
                    description: "",
                    category: "",
                    price: ""
                })
                setImage(null);
            }

        }
        catch (error) {
            console.log(error);
            alert("Failed to add food")
        }

    }



    return (
        <div className="mx-2 mt-2">
            <div className='row justify-content-center'>
                <div className='card col-md-6'>
                    <h2 className='card-title'>Add Food</h2>
                    <form onSubmit={onSubmitHandler}>

                        <div className="mb-3 ">
                            <label htmlFor="image" className="form-label"><img src={image ? URL.createObjectURL(image) : assets.upload_icon} alt="" height={100} width={150} /></label>
                            <input type="file" className="form-control" id="image" name='image' hidden onChange={(e) => setImage(e.target.files[0])} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="Name" className="form-label">Name</label>
                            <input type="text" className="form-control" id="Name" required name='name' onChange={onChangeHandler} value={data.name} />
                        </div>
                        <div className="mb-3 ">
                            <label htmlFor="description" className="form-label">Description</label>
                            <textarea className="form-control" id="description" required name='description' onChange={onChangeHandler} value={data.description} />
                        </div>
                        <div className="mb-3 ">
                            <label htmlFor="category" className="form-label">Category</label>
                            <select name="category" id="category" className="form-select">
                                <option value="Biriyani">Biriyani</option>
                                <option value="Cake">Cake</option>
                                <option value="Ice cream">Ice cream</option>
                                <option value="Rolls">Rolls</option>
                                <option value="Pasta">Pasta</option>
                                <option value="Pizza">Pizza</option>
                                <option value="Smoothies">Smoothies</option>
                                <option value="Noodles">Noodles</option>
                                <option value="Curry">Curry</option>
                                <option value="Rice">Rice</option>
                                <option value="Chicken">Chicken</option>
                                <option value="Fish">Fish</option>
                                <option value="Soup">Soup</option>
                                <option value="Salad">Salad</option>
                                <option value="Bread">Bread</option>
                                <option value="Dessert">Dessert</option>
                                <option value="Drink">Drink</option>
                                <option value="Snack">Snack</option>

                            </select>
                        </div>
                        <div className="mb-3 ">
                            <label htmlFor="price" className="form-label">Price</label>
                            <input type="number" className="form-control" id="price" required name='price' onChange={onChangeHandler} value={data.price} />
                        </div>


                        <button type="submit" className="btn btn-primary">Save</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddFood
