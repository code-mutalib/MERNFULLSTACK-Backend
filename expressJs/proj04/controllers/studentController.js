export let cb1 = (req, res) => {
     console.log('request from cb1')
     res.send('coming from diffrent file')
}

export let cb2 = (req, res) => {
     console.log('request from cb2')
     res.send('coming from diffrent file')
}